import express from "express"
import protect from "../middlewares/authMiddleware"
import { createResume, deleteResume, getPublicResumeById, getUserResumeById, updateResume } from "../controllers/resumeController"
import upload from "../configs.js/multer"

const resumeRouter=express.Router()

resumeRouter.post('/create',protect,createResume)
resumeRouter.post('/delete/:resumeId',protect,deleteResume)
resumeRouter.put('/update',upload.single('image'),updateResume)
resumeRouter.get('/get/:resumeId',protect,getUserResumeById)
resumeRouter.get('/get/:resumeId',getPublicResumeById)

export default resumeRouter