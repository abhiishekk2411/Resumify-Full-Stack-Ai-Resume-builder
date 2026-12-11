import ai from "../configs.js/ai.js";

//controller for enhancing resume's professionl sumary
export const enhanceProfessionalSummary=async (req,res) => {
    try {
        const {userContent}=req.body
        if(!userContent){
            return res.status(400).json({message:"missing required fields"})
        }
        else{
            const response=await ai.chat.completions.create({
                model:process.env.GEMINI_MODEL,
                messages:[
                    {
                        role:"system",
                        content:"You are an expert in resume Writing.Your task is to enhance the professional summary of a resume. The summary should be 2-3 sentences also highlighting key skills, experience, and career objectives. Make it compelling and ATS-friendly. and only return text no options or anything else."
                    },
                    {
                        role:"user",
                        content:userContent
                    }
                ]
            })
            const enhancedContent = response.choices[0].message.content;
            res.status(200).json({enhancedContent})
        }        
    } catch (error) {
        res.status(400).json({message:error.message})
    }
    
}


//controller for enhancing resume job description
export const enhanceJobDescription=async (req,res) => {
    try {
        const {userContent}=req.body
        if(!userContent){
            return res.status(400).json({message:"missing required fields"})
        }
        else{
            const response=await ai.chat.completions.create({
                model:process.env.GEMINI_MODEL,
                messages:[
                    {
                        role:"system",
                        content:"You are an expert in resume writing. Your task is to enhance the job description of a resume. The job description should be only in 1-2 sentence also highlighting key responsibilities and achievements. Use action verbs and quantifiable results where possible. Make it ATS-friendly. and only return text no options or anything else."
                    },
                    {
                        role:"user",
                        content:userContent
                    }
                ]
            })
            const enhancedContent = response.choices[0].message.content;
            res.status(200).json({enhancedContent})
        }        
    } catch (error) {
        res.status(400).json({message:error.message})
    }
    
}


//Controller for uploading resume to the database
export const uploadResume=async (req,res) => {
    try {
        
            const response=await ai.chat.completions.create({
                model:process.env.GEMINI_MODEL,
                messages:[
                    {
                        role:"system",
                        content:"You are an expert in resume writing. Your task is to enhance the job description of a resume. The job description should be only in 1-2 sentence also highlighting key responsibilities and achievements. Use action verbs and quantifiable results where possible. Make it ATS-friendly. and only return text no options or anything else."
                    },
                    {
                        role:"user",
                        content:userContent
                    }
                ]
            })
            const enhancedContent = response.choices[0].message.content;
            res.status(200).json({enhancedContent})
    } catch (error) {
        res.status(400).json({message:error.message})
    }
    
}
