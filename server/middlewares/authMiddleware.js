import jwt from "jsonwebtoken"

const protect = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith("Bearer ")
        ? authHeader.slice(7).trim()
        : authHeader?.trim();
    if (!token) {
        return res.status(401).json({ message: 'unauthorized' });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.userId;
        next();
    } catch (error) {
        return res.status(401).json({ message: error.message });
    }
};

export default protect