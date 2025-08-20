const db = require("./config/db");

db.query("SELECT 1 + 1 AS result", (err, results) => {
    if (err) {
        console.error("Database connection failed:", err);
    } else {
        console.log("Database connected! Result:", results[0].result);
    }
    process.exit();
});
