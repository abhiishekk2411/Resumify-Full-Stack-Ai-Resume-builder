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
    const systemPrompt = `You are an expert AI Agent that extracts structured data from resumes.
Return ONLY a valid JSON object matching the exact snake_case schema provided by the user.
Rules:
- Use ONLY the exact keys shown in the schema (especially "personal_info.full_name", "professional_summary", "project" singular, and "experience[].position").
- Never omit "personal_info", "professional_summary", "skills", "experience", "project", or "education". Use "" for missing strings, false for missing booleans, and [] for missing arrays.
- Format ALL dates ("start_date", "end_date", "graduation_date") strictly as "YYYY-MM" (for example "2024-06", "2026-07"). If a date is missing, ongoing ("Present"/"Current"), or cannot be parsed to a month/year, use "". If only a year is given (e.g. "2025"), use "2025-01".
- For current/ongoing jobs, set "is_current": true and "end_date": "".
- Keep "skills" as a flat array of strings (e.g. ["JavaScript", "React"]).`;

    const userPrompt = `Extract data from this resume text and return ONLY a JSON object with this exact structure:
{
  "professional_summary": "",
  "skills": [],
  "personal_info": {
    "full_name": "",
    "profession": "",
    "email": "",
    "phone": "",
    "location": "",
    "linkedin": "",
    "website": ""
  },
  "experience": [
    {
      "company": "",
      "position": "",
      "start_date": "YYYY-MM",
      "end_date": "YYYY-MM",
      "description": "",
      "is_current": false
    }
  ],
  "project": [
    {
      "name": "",
      "type": "",
      "description": ""
    }
  ],
  "education": [
    {
      "institution": "",
      "degree": "",
      "field": "",
      "graduation_date": "YYYY-MM",
      "gpa": ""
    }
  ]
}

Resume text:
${resumeText}`;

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

    const rawContent = response.choices[0]?.message?.content || "{}";
    const cleanedData = rawContent
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();
    const parsedData = JSON.parse(cleanedData);

    const normalizeDate = (val) => {
      if (typeof val !== "string") return "";
      const trimmed = val.trim();
      if (/^\d{4}-\d{2}$/.test(trimmed)) return trimmed;
      if (/^\d{4}$/.test(trimmed)) return `${trimmed}-01`;
      const monthYear = trimmed.match(/^(\d{4})[-/](\d{1,2})/);
      if (monthYear) {
        return `${monthYear[1]}-${monthYear[2].padStart(2, "0")}`;
      }
      return "";
    };

    const str = (val) => (typeof val === "string" ? val.trim() : val == null ? "" : String(val).trim());
    const pi = parsedData?.personal_info || {};
    const rawExperience = Array.isArray(parsedData?.experience) ? parsedData.experience : [];
    const rawProjects = Array.isArray(parsedData?.project)
      ? parsedData.project
      : Array.isArray(parsedData?.projects)
      ? parsedData.projects
      : [];
    const rawEducation = Array.isArray(parsedData?.education) ? parsedData.education : [];
    const rawSkills = Array.isArray(parsedData?.skills) ? parsedData.skills : [];

    const normalizedData = {
      professional_summary: str(parsedData?.professional_summary),
      skills: rawSkills.map(str).filter(Boolean),
      personal_info: {
        image: "",
        full_name: str(pi.full_name),
        profession: str(pi.profession),
        email: str(pi.email),
        phone: str(pi.phone),
        location: str(pi.location),
        linkedin: str(pi.linkedin),
        website: str(pi.website),
      },
      experience: rawExperience.map((exp) => ({
        company: str(exp?.company),
        position: str(exp?.position),
        start_date: normalizeDate(exp?.start_date),
        end_date: exp?.is_current ? "" : normalizeDate(exp?.end_date),
        description: str(exp?.description),
        is_current: Boolean(exp?.is_current),
      })),
      project: rawProjects.map((proj) => ({
        name: str(proj?.name),
        type: str(proj?.type),
        description: str(proj?.description),
      })),
      education: rawEducation.map((edu) => ({
        institution: str(edu?.institution),
        degree: str(edu?.degree),
        field: str(edu?.field),
        graduation_date: normalizeDate(edu?.graduation_date),
        gpa: str(edu?.gpa),
      })),
    };

    const newResume = await Resume.create({ userId, title, ...normalizedData });
    res.json({ resumeId: newResume._id });
  } catch (error) {
    console.error("uploadResume error:", error);
    return res.status(error?.status || 500).json({ message: error.message });
  }
};
