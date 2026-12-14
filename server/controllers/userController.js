import User from "../models/User.js";
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import Resume from "../models/Resume.js";

const generateToken=(userId)=>{
    const token=jwt.sign({userId},process.env.JWT_SECRET,{expiresIn:'7d'})
    return token
}

// controller  for user registration
export const registerUser=async(req,res)=>{
    try {
        const {name,email,password}=req.body;

        //if any missing field
        if(!name || !email || !password){
            return res.status(400).json({message:"Missing Fields required"})
        }

        //check if user already exists
        const user=await User.findOne({email})
        if(user){
            return res.status(400).json({message:"user already exists"})
        }

        //creating new user
        const hashedPassword=await bcrypt.hash(password,10)
        const newUser=await User.create({
            name,email,password:hashedPassword
        })

        //return success mesaage
        const token=generateToken(newUser._id)
        newUser.password=undefined
        return res.status(201).json({message:"User created successfully",token,user:newUser})
        
    } catch (error) {
        return res.status(400).json({message:error.message})
        
    }
}

//controller for user login
export const loginUser=async(req,res)=>{
    try {
        const {email,password}=req.body;

        //check if user already exists
        const user=await User.findOne({email})
        if(!user){
            return res.status(400).json({message:"Invalid email or password"})
        }

        //check if password is correct
        if (!(await user.comparePassword(password))) {
            return res.status(400).json({message:"Incorrect password"})
        }

        //return success mesaage
        const token=generateToken(user._id)
        user.password=undefined
        return res.status(200).json({message:"User login successfully",token,user})
        
    } catch (error) {
        return res.status(400).json({message:error.message})
        
    }
}


// controller for getting user by id
export const getUserById=async(req,res)=>{
    try {
        const userId=req.userId

        //check if user exists
        const user=await User.findById(userId)
        if(!user){
            return res.status(400).json({message:'user not found'})
        }
        //return user
        user.password=undefined
        return res.status(200).json({user})
    }catch (error) {
        return res.status(400).json({message:error.message})
        
    }
}


//Controller for geetting user resumes
export const getUserResumes=async (req,res) => {
    try {
        const userId=req.userId
        //getting resumes
        const resumes = await Resume.find({ userId });
        return res.status(200).json({resumes})
        
    } catch (error) {
        return res.status(400).json({message:error.message})        
    }
    
}
