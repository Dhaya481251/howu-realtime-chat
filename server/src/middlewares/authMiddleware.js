import jwt from 'jsonwebtoken';

const authMiddleware = (req,res,next) => {
    try {
        const authHeader = req.headers.authorization;
        if(!authHeader){
            return res.status(401).json({err:'Authorization header missing'})
        }

        if(!authHeader.startsWith('Bearer ')){
            return res.status(401).json({err:'Unauthorized'})
        }

        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token,process.env.JWT_SECRET);

        req.user = decoded.userId;

        next();
    } catch (error) {
        return res.status(401).json({err:'Invalid or expired token'});
    }
}

export {
    authMiddleware
}