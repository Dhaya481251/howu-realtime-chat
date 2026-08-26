import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    authProvider:{
        type: String,
        required:true,
        default:'local',
        enum:['local','google']
    },
    profilePicture:{
        type:String
    },
    status:{
        type:String,
        required:true,
        default:'offline',
        enum:['offline','online']
    }
},{timestamps:true})


const User = mongoose.model('User',userSchema);

export default User;