import { json } from "express"
import Resume from "../models/Resume.js"
import imagekit from "../configs.js/imageKit.js";
import fs from "fs"

//constroller for creating a resume
export const createResume=async (req,res) => {
    try {
        const userId=req.userId
        const {title}=req.body
        const newResume=await Resume.create({userId,title})
        return res.status(201).json({message:"Resume created successfully",resume:newResume})

    } catch (error) {
        return res.status(400).json({message:error.message})
    }
    
}


//controller for deleting a resume
export const deleteResume=async (req,res) => {
    try {
        const userId=req.userId
        const resumeId=req.params
        await Resume.findOneAndDelete({userId,_id:resumeId})
        return res.status(201).json({message:"Resume deleted successfully"})

    } catch (error) {
        return res.status(400).json({message:error.message})
    }
    
}

//controller for getting user resume by id
export const getUserResumeById=async (req,res) => {
    try {
        const userId=req.userId
        const {resumeId}=req.params
        const resume=await Resume.findOne({userId,_id:resumeId})
        if(!resume){
            return res.status(404).json({message:"Resume not found"})
        }
        resume.__v=undefined
        resume.createdAt=undefined
        resume.updatedAt=undefined
        return res.status(200).json({resume})

    } catch (error) {
        return res.status(400).json({message:error.message})        
    }
    
}

//Controller for getting resume by id public
export const getPublicResumeById=async (req,res) => {
    try {
        const {resumeId}=req.params
        const resume=await Resume.findOne({public:true,_id:resumeId})
        
        if(!resume){
            return res.status(404).json({message:"Resume not found"})
        }
        return res.status(201).json({resume})
    } catch (error) {
        return res.status(400).json({message:error.message})                 
    }
    
}

const applyImageKitBgRemoval = (imageUrl, removeBg) => {
    if (typeof imageUrl !== 'string' || !imageUrl.includes('ik.imagekit.io')) {
        return imageUrl;
    }
    try {
        const url = new URL(imageUrl);
        const currentTr = url.searchParams.get('tr') || '';
        const parts = currentTr
            .split(',')
            .map((p) => p.trim())
            .filter((p) => p && p !== 'e-bgremove');
        if (removeBg) {
            parts.push('e-bgremove');
        }
        if (parts.length > 0) {
            url.searchParams.set('tr', parts.join(','));
        } else {
            url.searchParams.delete('tr');
        }
        return url.toString();
    } catch (err) {
        console.error('Failed to update ImageKit URL transformation:', err.message);
        return imageUrl;
    }
};

//controller for updating a resume
export const updateResume = async (req, res) => {
    try {
        const userId = req.userId;
        const { resumeId, resumeData, removeBackground } = req.body;
        const image = req.file;
        const shouldRemoveBg =
            removeBackground === 'yes' ||
            removeBackground === 'true' ||
            removeBackground === true;

        let resumeDataCopy;
        if (typeof resumeData === 'string') {
            resumeDataCopy = JSON.parse(resumeData);
        } else {
            resumeDataCopy = structuredClone(resumeData);
        }

        if (image) {
            let response;
            try {
                const imageBufferData = fs.createReadStream(image.path);
                response = await imagekit.files.upload({
                    file: imageBufferData,
                    fileName: 'resume.png',
                    folder: 'user-resumes',
                    transformation: {
                        pre:
                            'w-300,h-300,fo-face,z-0.75' +
                            (shouldRemoveBg ? ',e-bgremove' : ''),
                    },
                });
            } catch (ikError) {
                console.error(
                    'ImageKit upload/transformation error:',
                    ikError?.response?.data || ikError
                );
                throw ikError;
            } finally {
                fs.unlink(image.path, () => {});
            }

            if (!resumeDataCopy.personal_info) {
                resumeDataCopy.personal_info = {};
            }
            resumeDataCopy.personal_info.image = response.url;
            console.log("Final profile image URL:", resumeDataCopy.personal_info.image);
        } else if (resumeDataCopy.personal_info?.image) {
            resumeDataCopy.personal_info.image = applyImageKitBgRemoval(
                resumeDataCopy.personal_info.image,
                shouldRemoveBg
            );
            console.log("Final profile image URL:", resumeDataCopy.personal_info.image);
        }

        const resume = await Resume.findOneAndUpdate(
            { userId, _id: resumeId },
            resumeDataCopy,
            { new: true }
        );

        if (!resume) {
            return res.status(404).json({ message: "Resume not found" });
        }

        return res.status(200).json({ message: "Resume updated successfully", resume });
    } catch (error) {
        console.error("updateResume error:", error);
        return res.status(400).json({ message: error.message });
    }
};