const jwt = require("jsonwebtoken");
let secretkey = "@123#";

module.exports = (req, res, next) => {
    const authHeader = req.headers["authorization"];
    if (!authHeader) {
        return res.json({
            status: 404,
            success: false,
            message: "No token found!"
        });
    }

    const token = authHeader.split(" ")[1]; // Extract Bearer token
    if (!token) {
        return res.json({
            status: 403,
            success: false,
            message: "Token format is invalid!"
        });
    }

    jwt.verify(token, secretkey, (err, decoded) => {
        if (err) {
            return res.json({
                status: 422,
                success: false,
                message: "Unauthorized access!"
            });
        } else {
            req.decoded = decoded;
            next();
        }
    });
};
