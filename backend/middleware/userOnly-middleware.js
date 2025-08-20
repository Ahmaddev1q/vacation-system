// middleware/userOnly-middleware.js
function userOnly(req, res, next) {
    if (req.user && req.user.role === "user") {
        return next();
    }
    return res.status(403).send("Access denied: Users only.");
}

module.exports = userOnly;
