// middleware/auth-middleware.js
const jwt = require("jsonwebtoken");

function verifyToken(req, res, next) {
    const authHeader = req.headers.authorization;

    // يجب أن يكون التوكن في صيغة Bearer
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).send("Access denied: No token provided.");
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        // نضيف بيانات المستخدم للكائن req لاستخدامها لاحقًا
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).send("Access denied: Invalid or expired token.");
    }
}

module.exports = verifyToken;
