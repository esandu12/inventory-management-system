const jwt = require("jsonwebtoken");

// Checks the "Authorization: Bearer <token>" header and puts the user on req.user
function authenticate(req, res, next) {
    const header = req.headers.authorization || "";
    const [scheme, token] = header.split(" ");

    if (scheme !== "Bearer" || !token) {
        return res.status(401).json({ message: "Please sign in first" });
    }

    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET);
        return next();
    } catch {
        return res.status(401).json({ message: "Session expired, please sign in again" });
    }
}

// Allows the request only if the signed-in user has one of the given roles
function requireRole(...roles) {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({ message: "You do not have permission to do this" });
        }
        return next();
    };
}

module.exports = { authenticate, requireRole };
