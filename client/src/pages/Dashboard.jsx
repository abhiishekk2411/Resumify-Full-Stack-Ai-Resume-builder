import {
  FilePenLineIcon,
  LoaderCircleIcon,
  PencilIcon,
  PlusIcon,
  TrashIcon,
  UploadCloud,
  UploadCloudIcon,
  XIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import api from "../configs/api";
import toast from "react-hot-toast";
import pdftotext from "react-pdftotext"
import { pdfjs } from "react-pdf";
import pdfWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";

pdfjs.GlobalWorkerOptions.workerSrc = pdfWorker;

const Dashboard = () => {

  const {token}=useSelector((state)=>state.auth)

  const [allResumes, setAllResumes] = useState([]);
  const [showCreateResume, setShowCreateResume] = useState(false);
  const [showUploadResume, setShowUploadResume] = useState(false);
  const [title, setTitle] = useState("");
  const [resume, setResume] = useState(null);
  const [editResumeId, setEditResumeId] = useState("");
  const navigate = useNavigate();
  const [isLoading,setIsLoading]=useState(false)

  useEffect(() => {
    const loadAllResumes = async () => {
      try {
        const { data } = await api.get('/api/users/resumes', { headers: { Authorization: token } });
        setAllResumes(data.resumes || []);
      } catch (error) {
        toast.error(error?.response?.data?.message || error.message);
      }
    };

    if (token) {
      loadAllResumes();
    }
  }, [token]);

  const createResume = async (event) => {
    try {
      event.preventDefault()
      const {data}=await api.post('/api/resumes/create',{title},{headers:{Authorization:token}})
      setAllResumes([...allResumes, data.resume])
      setTitle("")
      setShowCreateResume(false)
      navigate(`/app/builder/${data.resume._id}`)
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message)
    }
  };

  const uploadResume = async (event) => {
    event.preventDefault();
    if (!resume) {
      toast.error("Please select a PDF file to upload");
      return;
    }
    setIsLoading(true);
    try {
      console.log("[uploadResume] Extracting text from PDF:", resume.name, resume.size);
      const resumeText = await pdftotext(resume);
      console.log("[uploadResume] Extracted text length:", resumeText?.length ?? 0);
      if (!resumeText?.trim()) {
        toast.error("Could not extract text from this PDF");
        return;
      }
      console.log("[uploadResume] Sending POST /api/ai/upload-resume");
      const { data } = await api.post(
        '/api/ai/upload-resume',
        { title, resumeText },
        { headers: { Authorization: token } }
      );
      console.log("[uploadResume] Response received:", data);
      setTitle('');
      setResume(null);
      setShowUploadResume(false);
      navigate(`/app/builder/${data.resumeId}`);
    } catch (error) {
      console.error("[uploadResume] Error:", error.response?.data || error);
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const editTitle = async (event) => {
    try {
      event.preventDefault();
      const { data } = await api.put(
        '/api/resumes/update',
        { resumeId: editResumeId, resumeData: { title } },
        { headers: { Authorization: token } }
      );
      setAllResumes(
        allResumes.map((resume) =>
          resume._id === editResumeId ? { ...resume, title } : resume
        )
      );
      setTitle('');
      setEditResumeId('');
      toast.success(data.message);
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  const deleteResume = async (resumeId) => {
    try {
      const confirm = window.confirm('Are you sure you want to delete this resume?');
      if (confirm) {
        const { data } = await api.delete(`/api/resumes/delete/${resumeId}`, {
          headers: { Authorization: token },
        });
        setAllResumes(allResumes.filter((resume) => resume._id !== resumeId));
        toast.success(data.message);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  return (
    <div className="bg-[#FCFBF7] min-h-[calc(100vh-56px)]">
      <div className="max-w-7xl px-4 sm:px-6 py-8 mx-auto">
        {/* Classic Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200/80">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              My Resumes
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Create, refine, and download ATS-ready resumes
            </p>
          </div>
          <span className="inline-flex items-center self-start sm:self-auto px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-xs">
            {allResumes.length} {allResumes.length === 1 ? "Resume" : "Resumes"}
          </span>
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto mt-7">
          <button
            onClick={() => setShowCreateResume(true)}
            className="flex items-center gap-4 text-left bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:border-green-500 hover:shadow-md transition-all duration-200 cursor-pointer group"
          >
            <div className="size-12 shrink-0 rounded-xl bg-green-600 text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <PlusIcon className="size-6" />
            </div>
            <div>
              <p className="text-base font-semibold text-slate-900 group-hover:text-green-700 transition-colors">
                Create Resume
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                Start fresh with a clean ATS-friendly layout
              </p>
            </div>
          </button>

          <button
            onClick={() => {
              setShowUploadResume(true);
            }}
            className="flex items-center gap-4 text-left bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:border-green-500 hover:shadow-md transition-all duration-200 cursor-pointer group"
          >
            <div className="size-12 shrink-0 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <UploadCloudIcon className="size-6" />
            </div>
            <div>
              <p className="text-base font-semibold text-slate-900 group-hover:text-slate-950 transition-colors">
                Upload Existing
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                Import a PDF resume and polish it with AI
              </p>
            </div>
          </button>
        </div>

        {/* Classic Resume Cards */}
        <div className="mt-10">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4">
            Saved Resumes
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {allResumes.map((resume, index) => (
              <button
                onClick={() => navigate(`/app/builder/${resume._id}`)}
                key={resume._id || index}
                className="relative flex flex-col justify-between text-left w-full h-44 bg-white border border-slate-200/90 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:border-green-500/60 transition-all duration-200 cursor-pointer overflow-hidden group"
              >
                <div
                  className={`h-1.5 w-full ${
                    index % 2 === 0 ? "bg-green-600" : "bg-slate-800"
                  }`}
                />
                <div className="flex-1 flex flex-col justify-between p-4 w-full">
                  <div className="flex items-start justify-between gap-2">
                    <div className="size-10 rounded-xl bg-green-50 text-green-700 border border-green-100 flex items-center justify-center shrink-0">
                      <FilePenLineIcon className="size-5" />
                    </div>
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-1"
                    >
                      <PencilIcon
                        onClick={() => {
                          setEditResumeId(resume._id);
                          setTitle(resume.title);
                        }}
                        className="size-7 p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                      />
                      <TrashIcon
                        onClick={() => deleteResume(resume._id)}
                        className="size-7 p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="mt-3">
                    <p className="text-base font-semibold text-slate-900 truncate group-hover:text-green-700 transition-colors">
                      {resume.title}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Updated on {new Date(resume.updatedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {showCreateResume && (
          <form
            onSubmit={createResume}
            onClick={() => setShowCreateResume(false)}
            action=""
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-30 flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative bg-white border border-slate-200 shadow-xl rounded-2xl w-full p-6 max-w-sm"
            >
              <h2 className="text-lg font-semibold text-slate-900">
                Create a Resume
              </h2>
              <p className="text-xs text-slate-500 mt-1 mb-4">
                Give your new resume a clear title to get started.
              </p>
              <input
                onChange={(e) => setTitle(e.target.value)}
                value={title}
                type="text"
                placeholder="Enter Resume Title"
                className="w-full px-3.5 py-2.5 mb-4 text-sm bg-white border border-slate-300 rounded-lg focus:border-green-600 focus:ring-2 focus:ring-green-600/20 outline-none"
              />
              <button className="w-full py-2.5 text-sm font-medium bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-xs">
                Create Resume
              </button>
              <XIcon
                onClick={() => {
                  setShowCreateResume(false);
                  setTitle("");
                }}
                className="absolute top-4 right-4 size-5 text-slate-400 hover:text-slate-700 cursor-pointer transition-colors"
              />
            </div>
          </form>
        )}

        {showUploadResume && (
          <form
            onClick={() => setShowUploadResume(false)}
            onSubmit={uploadResume}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-30 flex items-center justify-center p-4"
            action=""
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative bg-white border border-slate-200 shadow-xl rounded-2xl w-full p-6 max-w-sm"
            >
              <h2 className="text-lg font-semibold text-slate-900">
                Upload a Resume
              </h2>
              <p className="text-xs text-slate-500 mt-1 mb-4">
                Upload an existing PDF resume to extract and refine it.
              </p>
              <input
                onChange={(e) => setTitle(e.target.value)}
                value={title}
                type="text"
                placeholder="Enter Resume Title"
                className="w-full px-3.5 py-2.5 mb-4 text-sm bg-white border border-slate-300 rounded-lg focus:border-green-600 focus:ring-2 focus:ring-green-600/20 outline-none"
              />
              <div>
                <label htmlFor="resume-input" className="block text-sm font-medium text-slate-700">
                  Select Resume File
                  <div className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-slate-300 bg-slate-50/60 text-slate-500 rounded-xl p-4 py-8 my-3 hover:border-green-500 hover:bg-green-50/40 hover:text-green-700 cursor-pointer transition-colors">
                    {resume ? (
                      <p className="text-sm font-medium text-green-700 text-center break-all">
                        {resume.name}
                      </p>
                    ) : (
                      <>
                        <UploadCloud className="size-10 stroke-1.5" />
                        <p className="text-sm font-medium">Click to upload PDF</p>
                      </>
                    )}
                  </div>
                </label>
                <input
                  type="file"
                  id="resume-input"
                  accept=".pdf"
                  hidden
                  onChange={(e) => setResume(e.target.files[0])}
                />
              </div>
              <button
                disabled={isLoading}
                className="w-full py-2.5 mt-1 text-sm font-medium bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2 shadow-xs"
              >
                {isLoading && <LoaderCircleIcon className="animate-spin size-4 text-white" />}
                {isLoading ? "Uploading..." : "Upload Resume"}
              </button>
              <XIcon
                onClick={() => {
                  setShowUploadResume(false);
                  setTitle("");
                }}
                className="absolute top-4 right-4 size-5 text-slate-400 hover:text-slate-700 cursor-pointer transition-colors"
              />
            </div>
          </form>
        )}

        {editResumeId && (
          <form
            onSubmit={editTitle}
            onClick={() => setEditResumeId("")}
            action=""
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-30 flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative bg-white border border-slate-200 shadow-xl rounded-2xl w-full p-6 max-w-sm"
            >
              <h2 className="text-lg font-semibold text-slate-900">
                Edit Resume Title
              </h2>
              <p className="text-xs text-slate-500 mt-1 mb-4">
                Update the title for this resume document.
              </p>
              <input
                onChange={(e) => setTitle(e.target.value)}
                value={title}
                type="text"
                placeholder="Enter Resume Title"
                className="w-full px-3.5 py-2.5 mb-4 text-sm bg-white border border-slate-300 rounded-lg focus:border-green-600 focus:ring-2 focus:ring-green-600/20 outline-none"
              />
              <button className="w-full py-2.5 text-sm font-medium bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-xs">
                Update
              </button>
              <XIcon
                onClick={() => {
                  setEditResumeId("");
                  setTitle("");
                }}
                className="absolute top-4 right-4 size-5 text-slate-400 hover:text-slate-700 cursor-pointer transition-colors"
              />
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
