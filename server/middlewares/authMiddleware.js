import jwt from "jsonwebtoken"

const protect=async(req,resizeBy,next)=>{
    const token=req.header.authorization
    if(!token){
        return res.status(401).json({message:'unauthorized'})
    }
    try {
        const decoded=jwt.verify(token,process.env.JWT_SECRET)
        req.userId=decoded.userId
        next()

    } catch (error) {
        resizeBy.status(400).json({message:error.message})
        
    }
}

export default protect