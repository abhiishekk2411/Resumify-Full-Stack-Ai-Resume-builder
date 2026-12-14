# Resumify — AI-Powered Resume Builder

An AI-powered full-stack resume builder built with **React**, **Vite**, **Redux Toolkit**, **Express**, **MongoDB**, **ImageKit**, and **Gemini** (via the OpenAI-compatible SDK). Users can create resumes from scratch, import and parse existing PDF resumes with AI, customize templates and accent colors in real time, enhance bullet points and summaries, share public links, and export crisp single-page A4 PDFs.

🌐 **Live App:** `https://your-resumify-app.vercel.app`  
⚙️ **Backend API:** `https://your-resumify-api.onrender.com`

---

## ✨ Key Features

- **Authentication & Persistent Sessions**
  - Email/password registration and login with `bcryptjs` password hashing and 7-day JWT authentication.
  - Persistent session handling via `localStorage` and Redux Toolkit (`authSlice`).
- **Resume Dashboard (`/app`)**
  - Create blank resumes, rename existing titles, and delete resumes with instant state updates.
  - Import existing PDF resumes (`react-pdftotext` + local Vite-bundled `pdfjs-dist` worker) and extract structured resume sections using Gemini AI.
- **Interactive Live Resume Builder (`/app/builder/:resumeId`)**
  - **6 Guided Editor Sections:** Personal Info (with profile photo upload via Multer + ImageKit), Professional Summary, Experience, Education, Projects, and Skills.
  - **4 ATS-Friendly Templates:** `Classic`, `Modern`, `Minimal Image`, and `Minimal`.
  - **10 Accent Color Presets:** Blue (`#3B82F6`), Indigo (`#6366F1`), Purple (`#8B5CF6`), Green (`#10B981`), Red (`#EF4444`), Orange (`#F97316`), Teal (`#14B8A6`), Pink (`#EC4899`), Gray (`#6B7280`), and Black (`#1F2937`).
- **AI Writing & Parsing Assistance**
  - **Summary Enhancement (`POST /api/ai/enhance-pro-sum`):** Polishes professional summaries into concise, recruiter-ready statements.
  - **Experience Enhancement (`POST /api/ai/enhance-job-desc`):** Refines role responsibilities and impact descriptions.
  - **Smart PDF Extraction (`POST /api/ai/upload-resume`):** Parses raw PDF text into structured JSON and saves it directly to MongoDB.
- **Public Sharing & Single-Page A4 Export**
  - Toggle resume visibility between **Public** and **Private**, and share clean read-only links (`/view/:resumeId`) via the Web Share API.
  - Print/PDF export (`window.print()`) configured with `@page { size: A4 portrait; margin: 0; }`, exact color preservation, and automatic proportional scaling (`--print-scale`) when content exceeds `1122px` so dense resumes fit cleanly on a single A4 page.

---

## 🛠️ Tech Stack

### Frontend (`client/`)
- **Core:** React `^19.3.1`, React DOM `^19.3.1`, Vite `^8.3.6`
- **Routing & State:** React Router DOM `^7.18.5`, Redux Toolkit `^2.16.0`, React Redux `^9.3.1`
- **Styling & Icons:** Tailwind CSS `^4.3.5` (`@tailwindcss/vite`), Lucide React `^1.72.0`, React Icons `^5.7.0`
- **Networking & PDF Parsing:** Axios `^1.22.0`, `react-pdftotext` `^1.4.0`

### Backend (`server/`)
- **Runtime & Server:** Node.js (ES Modules), Express `^5.3.0`, CORS `^2.8.6`, Dotenv `^18.0.10`
- **Database:** MongoDB + Mongoose `^9.13.2` (`Resume-builder` database)
- **Auth & Security:** `jsonwebtoken` `^9.0.3`, `bcryptjs` `^3.0.3`
- **AI & Media Uploads:** OpenAI SDK `^7.72.0` (Gemini OpenAI-compatible endpoint), `@imagekit/nodejs` `^7.15.0`, Multer `^2.5.0`

---

## 📁 Project Structure

```text
resumify/
├── .gitignore
├── client/
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   ├── vercel.json                  # SPA client-side routing rewrites
│   └── src/
│       ├── App.jsx
│       ├── index.css                # Tailwind & @media print A4 layout rules
│       ├── main.jsx
│       ├── app/
│       │   ├── store.js
│       │   └── features/
│       │       └── authSlice.js
│       ├── assets/
│       │   ├── assets.js
│       │   ├── dummy_profile.png
│       │   ├── favicon.ico
│       │   ├── login-bg.webp
│       │   ├── logo.svg
│       │   └── templates/
│       ├── components/
│       │   ├── ColorPicker.jsx
│       │   ├── EducationForm.jsx
│       │   ├── ExperienceForm.jsx
│       │   ├── Loader.jsx
│       │   ├── Navbar.jsx
│       │   ├── PersonalInfoForm.jsx
│       │   ├── ProfessionalSummaryForm.jsx
│       │   ├── ProjectForm.jsx
│       │   ├── ResumePreview.jsx
│       │   ├── SkillsForm.jsx
│       │   ├── TemplateSelector.jsx
│       │   ├── HomePage/
│       │   │   ├── Banner.jsx
│       │   │   ├── CTA.jsx
│       │   │   ├── Features.jsx
│       │   │   ├── Footer.jsx
│       │   │   ├── HeroSection.jsx
│       │   │   └── Testimonials.jsx
│       │   └── templates/
│       │       ├── ClassicTemplate.jsx
│       │       ├── MinimalImageTemplate.jsx
│       │       ├── MinimalTemplate.jsx
│       │       └── ModernTemplate.jsx
│       ├── configs/
│       │   └── api.js
│       └── pages/
│           ├── Dashboard.jsx
│           ├── Home.jsx
│           ├── Layout.jsx
│           ├── Login.jsx
│           ├── Preview.jsx
│           └── ResumeBuilder.jsx
└── server/
    ├── .env
    ├── .gitignore
    ├── package.json
    ├── server.js
    ├── configs.js/
    │   ├── ai.js
    │   ├── db.js
    │   ├── imageKit.js
    │   └── multer.js
    ├── controllers/
    │   ├── aiController.js
    │   ├── resumeController.js
    │   └── userController.js
    ├── middlewares/
    │   └── authMiddleware.js
    ├── models/
    │   ├── Resume.js
    │   └── User.js
    └── routes/
        ├── aiRoutes.js
        ├── resumeRoutes.js
        └── userRoutes.js
```

---

## 🔐 Environment Variables

### Frontend (`client/.env`)
| Variable | Description | Example |
| :--- | :--- | :--- |
| `VITE_BASE_URL` | Base URL of the Express backend API | `http://localhost:3000/` |

### Backend (`server/.env`)
| Variable | Description | Example |
| :--- | :--- | :--- |
| `PORT` | Express server port (defaults to `3000`) | `3000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb+srv://<user>:<password>@<cluster>.mongodb.net` |
| `JWT_SECRET` | Secret key used to sign and verify JWTs | `<strong-random-hex-secret>` |
| `IMAGEKIT_PRIVATE_KEY` | ImageKit private key for profile photo uploads | `private_<your-key>` |
| `GEMINI_API_KEY` | Gemini API key for the OpenAI-compatible client | `<your-gemini-api-key>` |
| `GEMINI_BASE_URL` | Gemini OpenAI-compatible endpoint URL | `https://generativelanguage.googleapis.com/v1beta/openai/` |
| `GEMINI_MODEL` | Gemini model identifier | `gemini-2.5-flash` |

---

## 🔌 REST API Endpoints

Protected routes expect the `Authorization` header containing `<token>` or `Bearer <token>`.

### Health Check
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Public | Health check (`"Server is live"`) |

### Users (`/api/users`)
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/users/register` | Public | Register a new user and return `{ message, token, user }` |
| `POST` | `/api/users/login` | Public | Authenticate user and return `{ message, token, user }` |
| `GET` | `/api/users/data` | `protect` | Fetch authenticated user profile `{ user }` |
| `GET` | `/api/users/resumes` | `protect` | Fetch all resumes belonging to the logged-in user `{ resumes }` |

### Resumes (`/api/resumes`)
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/resumes/create` | `protect` | Create a new blank resume |
| `PUT` | `/api/resumes/update` | `protect` | Update resume sections, template, accent color, visibility, or upload profile `image` (`multipart/form-data`) |
| `DELETE` | `/api/resumes/delete/:resumeId` | `protect` | Delete a resume owned by the authenticated user |
| `GET` | `/api/resumes/get/:resumeId` | `protect` / Public | Fetch a specific resume for editing or public preview |

### AI Services (`/api/ai`)
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/ai/enhance-pro-sum` | `protect` | Enhance professional summary text (`{ userContent }`) |
| `POST` | `/api/ai/enhance-job-desc` | `protect` | Enhance job experience descriptions (`{ userContent }`) |
| `POST` | `/api/ai/upload-resume` | `protect` | Extract structured resume JSON from PDF text (`{ title, resumeText }`) and save to MongoDB |

---

## 🚀 Local Setup & Installation

### 1. Clone the Repository
```bash
git clone [https://github.com/abhiishekk2411/resumify.git](https://github.com/abhiishekk2411/resumify.git)
cd resumify
```

### 2. Setup & Run the Backend (`server`)
```bash
cd server
npm install
# Create server/.env with the environment variables listed above
npm run server   # Development mode (nodemon server.js)
# or: npm start  # Production mode (node server.js)
```

### 3. Setup & Run the Frontend (`client`)
Open a second terminal window:
```bash
cd client
npm install
# Create client/.env with VITE_BASE_URL=http://localhost:3000/
npm run dev      # Start Vite dev server
# or: npm run build  # Build production bundle into client/dist
```

---

## 👨‍💻 Author

**Abhishek Choudhary**  
- GitHub: [@abhiishekk2411](https://github.com/abhiishekk2411)
