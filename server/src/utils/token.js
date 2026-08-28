import jwt from 'jsonwebtoken';

const generateAccessToken = (userId) => {
    return jwt.sign(
        {userId},
        process.env.JWT_SECRET,
        {expiresIn:'15m'}
    )
}

const generateRefreshToken = (userId) => {
    return jwt.sign(
        {userId},
        process.env.JWT_SECRET,
        {expiresIn:'10s'}
    )
}

export {
    generateAccessToken,
    generateRefreshToken
}