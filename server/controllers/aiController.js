import ai from "../configs.js/ai.js";
import Resume from "../models/Resume.js";

//controller for enhancing resume's professionl sumary
export const enhanceProfessionalSummary = async (req, res) => {
  try {
    const { userContent } = req.body;
    if (!userContent) {
      return res.status(400).json({ message: "missing required fields" });
    } else {
      const response = await ai.chat.completions.create({
        model: process.env.GEMINI_MODEL,
        messages: [
          {
            role: "system",
            content:
              "You are an expert in resume Writing.Your task is to enhance the professional summary of a resume. The summary should be 2-3 sentences also highlighting key skills, experience, and career objectives. Make it compelling and ATS-friendly. and only return text no options or anything else.",
          },
          {
            role: "user",
            content: userContent,
          },
        ],
      });
      const enhancedContent = response.choices[0].message.content;
      res.status(200).json({ enhancedContent });
    }
  } catch (error) {
    console.error("enhanceProfessionalSummary error:", error);
    return res.status(error?.status || 500).json({ message: error.message });
  }
};

//controller for enhancing resume job description
export const enhanceJobDescription = async (req, res) => {
  try {
    const { userContent } = req.body;
    if (!userContent) {
      return res.status(400).json({ message: "missing required fields" });
    } else {
      const response = await ai.chat.completions.create({
        model: process.env.GEMINI_MODEL,
        messages: [
          {
            role: "system",
            content:
              "You are an expert in resume writing. Your task is to enhance the job description of a resume. The job description should be only in 1-2 sentence also highlighting key responsibilities and achievements. Use action verbs and quantifiable results where possible. Make it ATS-friendly. and only return text no options or anything else.",
          },
          {
            role: "user",
            content: userContent,
          },
        ],
      });
      const enhancedContent = response.choices[0].message.content;
      res.status(200).json({ enhancedContent });
    }
  } catch (error) {
    console.error("enhanceJobDescription error:", error);
    return res.status(error?.status || 500).json({ message: error.message });
  }
};

//Controller for uploading resume to the database
export const uploadResume = async (req, res) => {
  try {
    const { resumeText, title } = req.body;
    const userId = req.userId;

    if (!resumeText) {
      return res.status(400).json({ message: "Missing required fields" });
    }
    const systemPrompt =
      "You are an expert AI Agent to extract data from resume."
    const userPrompt = `extract data from this resume: ${resumeText}`
    const response = await ai.chat.completions.create({
      model: process.env.GEMINI_MODEL,
      messages: [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: userPrompt,
        },
      ],
      response_format: { type: "json_object" },
    });
    const extractedData = response.choices[0].message.content;
    const parsedData = JSON.parse(extractedData);
    const newResume = await Resume.create({ userId, title, ...parsedData });
    res.json({ resumeId: newResume._id });
  } catch (error) {
    console.error("uploadResume error:", error);
    return res.status(error?.status || 500).json({ message: error.message });
  }
};
