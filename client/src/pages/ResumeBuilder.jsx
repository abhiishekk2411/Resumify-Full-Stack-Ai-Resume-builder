import { useEffect, useState } from "react";
import dummyResumeData from "../assets/assets";
import { useParams } from "react-router-dom";

const ResumeBuilder = () => {

  const {resumeId}=useParams()

  const [resumeData,setResumeData]=useState({
    _id:"",
    title:"",
    personal_info:{},
    professional_summary:"",
    experience:[],
    education:[],
    projects:[],
    skills:[],
    template:"Classic",
    accent_color:"3B82F6",
    public:false
  })

  useEffect(() => {
  const loadExistingResume = async () => {
    const resume = dummyResumeData.find((resume) => resume._id === resumeId);
    if (resume) {
      setResumeData(resume);
      document.title = resume.title;
    }
  };

  loadExistingResume();
}, [resumeId]);

  return (
    <>
      <h1>ResumeBuilder Page</h1>
    </>
  );
};

export default ResumeBuilder;
