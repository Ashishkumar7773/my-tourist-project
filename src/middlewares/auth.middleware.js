import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        console.log("Auth Header", authHeader);


        const decoded = jwt.verify(authHeader, process.env.JWT_SECRET);
        console.log("Decode", decoded);
        req.user = decoded;
        next();
    } catch (error) {
        console.log(error.message)
        return res.status(401).json({ message: "Invalid or expired token" });
    }
};