//middleware/authMiddleware.js
// STEP 5
import jwt from 'jsonwebtoken';

export const protect = (req, res, next)=>{
    try{
        const authHeader = req.headers.authorization;
        if(!authHeader) return res.status(401).json({message : 'No token, authorization denied'});

        const token = authHeader.split(' ')[1]; //Bearer <token>
        // Now [1] means the second item in that array — 
        // i.e., the actual token value.

        if(!token) return res.status(401).json({message: 'No token'})

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; //{id, email, iat, exp}
        next();
    }
    catch(err){
        console.log('Auth middleware error:', err.message);
        return res.status(401).json({message : 'Token is not valid'})
    }
}