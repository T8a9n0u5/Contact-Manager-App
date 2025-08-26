const asyncHandler = require("express-async-handler");
const jwt = require("jsonwebtoken");

const validateToken = asyncHandler (async (req, res, next) => {
    let token;
    let authHeader = req.headers.Authorization || req.headers.authorization;
    if(authHeader && authHeader.startsWith("Bearer")) {
        token = authHeader.split(" ")[1];
        jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, decoded) => {
            if(err){
                res.status(401);
                throw new Error("User is not authenticated");
                // return res.status(401).json({ message: "User  is not authenticated" });
            }
            req.user = decoded.user; // Attach the decoded user information to the request object
            next(); // Proceed to the next middleware
        });

        if(!token){
            res.status(401);
            throw new Error("User is not authorized or token is missing");
        }
    //     } else {           //AI
    //     return res.status(401).json({ message: "Authorization token is missing" });
    }
});

module.exports = validateToken;