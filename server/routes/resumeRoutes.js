import express from "express"
import protect from "../middlewares/authMiddleware.js"
import { createResume, deleteResume, getPublicResumeById, getUserResumeById, updateResume } from "../controllers/resumeController.js"
import upload from "../configs.js/multer.js"

const resumeRouter=express.Router()

resumeRouter.post('/create',protect,createResume)
resumeRouter.delete('/delete/:resumeId', protect, deleteResume)
resumeRouter.put('/update', protect, upload.single('image'), updateResume)
resumeRouter.get('/get/:resumeId',protect,getUserResumeById)
resumeRouter.get('/get/:resumeId',getPublicResumeById)

export default resumeRouter