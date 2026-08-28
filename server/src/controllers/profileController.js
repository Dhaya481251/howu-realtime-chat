import User from "../models/User.js";

const getProfile = async(req,res) => {
    try {
        const userId = req.user;
        
        if(!userId){
            return res.status(400).json({err:'User id not found'});
        }

        const user = await User.findById(userId).select('-password');

        if(!user){
            return res.status(404).json({err:'User not found'});
        }

        return res.status(200).json({success:'user profile',userId,user})
    } catch (error) {
        return res.status(500).json({err:'Internal Server Error'});
    }
}

export default{
    getProfile
}