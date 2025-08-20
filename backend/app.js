// backend/app.js
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const dotenv = require("dotenv");
const path = require("path");
dotenv.config();

const usersController = require("./controllers-layer/users-controller");
const vacationsController = require("./controllers-layer/vacations-controller");
const followersController = require("./controllers-layer/followers-controller");
const reportsController = require("./controllers-layer/reports-controller");

const app = express();

app.use(helmet({ crossOriginResourcePolicy: false })); // يسمح للصور بالعرض cross-origin
app.use(cors({
  origin: ["http://localhost:5173"],
  credentials: true
}));
app.use(express.json());

// تفعيل static للصور (يجب مسار images إذا الصور هناك)
app.use("/uploads", cors({
  origin: ["http://localhost:5173"],
  credentials: true,
  methods: ["GET"]
}), express.static(path.join(__dirname, "uploads"), {
  setHeaders: (res) => {
    res.set("Cross-Origin-Resource-Policy", "cross-origin");
    // res.set("X-Content-Type-Options", "nosniff");
  }
}));

app.use("/api/users", usersController);
app.use("/api/vacations", vacationsController);
app.use("/api/followers", followersController);
app.use("/api/reports", reportsController);

// معالجة الأخطاء العامة
app.use((error, req, res, next) => {
    console.error("Global error handler:", error);
    res.status(500).json({ 
        error: "Internal server error",
        message: error.message 
    });
});

app.use("*", (req, res) => res.status(404).send("Route not found"));

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`Listening on port ${port}`));
