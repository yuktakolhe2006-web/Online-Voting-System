
/*
 * ElectionHub - Python + MySQL Integration
 * Connects existing JavaScript project with Python Flask API.
 */

(() => {
    const API_BASE = "http://127.0.0.1:5000/api";

    const KEYS = [
        "election",
        "positions",
        "candidates",
        "ballots"
    ];

    const originalSetItem = Storage.prototype.setItem;

    // Sync data with Python and MySQL
    function syncKey(key, rawValue) {

        if (!KEYS.includes(key)) return;

        let value;

        try {
            value = JSON.parse(rawValue);
        } catch (error) {
            return;
        }

        fetch(`${API_BASE}/sync`, {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                key: key,
                value: value
            })
        })

        .then(response => {
            if (!response.ok) {
                throw new Error("API error: " + response.status);
            }

            setConnectionStatus(true);
        })

        .catch(error => {
            console.warn(
                "MySQL synchronization failed:",
                error
            );

            setConnectionStatus(false);
        });
    }

    // Monitor localStorage changes
    Storage.prototype.setItem = function(key, value) {

        originalSetItem.call(this, key, value);

        if (this === window.localStorage) {
            syncKey(String(key), String(value));
        }
    };

    // Display database connection status
    function setConnectionStatus(connected) {

        let status = document.getElementById(
            "database-status"
        );

        if (!status) {

            status = document.createElement("div");

            status.id = "database-status";

            status.style.cssText =
                "position:fixed;" +
                "bottom:12px;" +
                "right:12px;" +
                "z-index:99999;" +
                "padding:8px 12px;" +
                "border-radius:6px;" +
                "font:12px Arial;" +
                "color:white;" +
                "box-shadow:0 2px 8px #0002;";

            document.body.appendChild(status);
        }

        if (connected) {

            status.textContent =
                "MySQL: Connected";

            status.style.background = "#15803d";

        } else {

            status.textContent =
                "MySQL: Offline - Using Browser Storage";

            status.style.background = "#b45309";
        }
    }

    // Check Python API and database connection
    fetch(`${API_BASE}/health`)

        .then(response => {

            if (!response.ok) {
                throw new Error("Database unavailable");
            }

            return response.json();
        })

        .then(() => {

            setConnectionStatus(true);

            // Transfer existing browser data to MySQL
            KEYS.forEach(key => {

                const value = localStorage.getItem(key);

                if (value !== null) {
                    syncKey(key, value);
                }
            });
        })

        .catch(() => {

            setConnectionStatus(false);

        });

})();
