# ElectionHub — Python + MySQL add-on

This package adds a Python (Flask) API and MySQL persistence to the existing
HTML/CSS/JavaScript project. The original `1.html`, `2.html`, `2.css`, and
`2.js` application logic is preserved. Only one script include is added to
each HTML page to activate the bridge.

## Requirements
- Python 3.10+
- MySQL Server 8+
- A modern browser

## Setup

1. Open MySQL Workbench or the MySQL command line and run `schema.sql`.
2. Open a terminal in this folder and install dependencies:

   ```bash
   python -m venv .venv
   # Windows:
   .venv\Scripts\activate
   # macOS/Linux:
   source .venv/bin/activate
   pip install -r requirements.txt
   ```
3. Copy `.env.example` to `.env` and enter your MySQL password.
4. Start the Python API:

   ```bash
   python app.py
   ```

5. Serve the `project` folder through a local web server (do not open the
   HTML file directly). For example:

   ```bash
   cd project
   python -m http.server 8000
   ```

6. Open `http://localhost:8000/1.html`.

## What is connected
- `election` — election details
- `positions` — election positions
- `candidates` — candidate profiles
- `ballots` — submitted ballot records

When the existing application writes these values to browser localStorage,
`integration.js` mirrors them to the Flask API, which stores them in MySQL.
The connection badge at the bottom-right reports API/database connectivity.
The browser's existing behavior remains available if the API is offline.

## Important limitations
- This is an educational integration layer, not a production voting system.
- The original voter login and admin login are demo/front-end checks. This
  add-on does not turn them into secure server-side authentication.
- The current UI still reads from localStorage. MySQL receives mirrored
  copies; it is not yet the authoritative source when opening the app on a
  different browser/device.
- Do not use this for real public elections. A production system needs
  server-side identity verification, authorization, one-vote enforcement,
  audit logging, encryption, backups, and independent security review.
