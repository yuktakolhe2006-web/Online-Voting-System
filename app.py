import os
import json
from datetime import datetime, timezone
from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector
from mysql.connector import Error
from dotenv import load_dotenv

load_dotenv()
app = Flask(__name__)
CORS(app)

DB_CONFIG = {
    "host": os.getenv("DB_HOST", "localhost"),
    "port": int(os.getenv("DB_PORT", "3306")),
    "user": os.getenv("DB_USER", "root"),
    "password": os.getenv("DB_PASSWORD", ""),
    "database": os.getenv("DB_NAME", "electionhub"),
}

ALLOWED_KEYS = {"election", "positions", "candidates", "ballots"}

def get_connection():
    return mysql.connector.connect(**DB_CONFIG)

@app.get("/api/health")
def health():
    try:
        conn = get_connection()
        conn.close()
        return jsonify({"status": "ok", "database": "connected"})
    except Error as exc:
        return jsonify({"status": "error", "database": "disconnected",
                        "message": str(exc)}), 503

@app.get("/api/state")
def get_state():
    try:
        conn = get_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT data_key, data_value FROM app_state")
        state = {key: json.loads(value) for key, value in cursor.fetchall()}
        cursor.close()
        conn.close()
        return jsonify(state)
    except Error as exc:
        return jsonify({"error": str(exc)}), 503

@app.post("/api/sync")
def sync_state():
    payload = request.get_json(silent=True) or {}
    key = payload.get("key")
    value = payload.get("value")

    if key not in ALLOWED_KEYS:
        return jsonify({"error": "Unsupported data key"}), 400
    if key in {"positions", "candidates", "ballots"} and not isinstance(value, list):
        return jsonify({"error": f"{key} must be a JSON array"}), 400
    if key == "election" and value is not None and not isinstance(value, dict):
        return jsonify({"error": "election must be an object or null"}), 400

    try:
        serialized = json.dumps(value, ensure_ascii=False)
        conn = get_connection()
        cursor = conn.cursor()
        cursor.execute(
            """INSERT INTO app_state (data_key, data_value, updated_at)
               VALUES (%s, %s, %s)
               ON DUPLICATE KEY UPDATE
                 data_value = VALUES(data_value),
                 updated_at = VALUES(updated_at)""",
            (key, serialized, datetime.now(timezone.utc).replace(tzinfo=None)),
        )
        conn.commit()
        cursor.close()
        conn.close()
        return jsonify({"saved": True, "key": key})
    except (Error, TypeError) as exc:
        return jsonify({"error": str(exc)}), 503

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=int(os.getenv("PORT", "5000")), debug=True)
