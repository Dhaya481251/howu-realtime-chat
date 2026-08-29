import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import { generateAccessToken, generateRefreshToken } from '../utils/token.js';
import jwt from 'jsonwebtoken';

const registerUser = async(req,res) => {
    try {
        const {name,email,password} = req.body;

        if(!name || !email || !password){
            return res.status(400).json({err:'Required fields are empty'});
        }

        const user = await User.findOne({email});

        if(user){
            return res.status(400).json({err:'User already exists'});
        }

        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password,salt);

        await User.create({
            name,
            email,
            password:hashedPassword
        });

        return res.status(201).json({success:'User created'});
    } catch (error) {
        return res.status(500).json({err:'Internal Server Error'});
    }
}

const loginUser = async(req,res) => {
    try {
        const {email,password} = req.body;

        if(!email || !password){
            return res.status(400).json({err:'Required fields are empty'});
        }

        const user = await User.findOne({email});

        if(!user){
            return res.status(404).json({err:'User not found'});
        }

        const comparePassword = await bcrypt.compare(password,user.password);
        if(!comparePassword){
            return res.status(400).json({err:'Incorrect password'});
        }

        const accessToken = generateAccessToken(user._id);
        const refreshToken = generateRefreshToken(user._id);
        
        res.cookie('refreshToken',refreshToken,{
            httpOnly:true,
            secure:false,
            sameSite:'lax',
            maxAge:7*24*60*60*1000
        })

        return res.status(200).json({
            success:'User logged in successfully',
            accessToken:accessToken
        });
    } catch (error) {
        return res.status(500).json({err:'Internal Server Error'});
    }
}

const refreshAccessToken = async(req,res) => {
    try {
        const refreshToken = req.cookies.refreshToken;
        if(!refreshToken){
            return res.status(401).json({err:'Unauthorized'});
        } 

        const decoded = jwt.verify(refreshToken,process.env.JWT_SECRET);
        
        const newAccessToken = generateAccessToken(decoded.userId);
        
        return res.status(200).json({success:'New token created',accessToken:newAccessToken});
    } catch (error) {
        console.log(error);
        return res.status(401).json({err:'Invalid or expired token'});
    }
}

const logoutUser = async(req,res) => {
    try {
        res.clearCookie('refreshToken');
        return res.status(200).json({success:'User logged out successfully'});
    } catch (error) {
        return res.status(500).json({err:'Internal Server Error'})
    }
}

export default {
    registerUser,
    loginUser,
    refreshAccessToken,
    logoutUser
}