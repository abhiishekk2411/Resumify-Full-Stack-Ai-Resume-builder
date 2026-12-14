import axios from "axios";
import { Loader2, Lock, Mail, User2Icon } from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../app/features/authSlice";
import toast from "react-hot-toast";
import loginBg from "../assets/login-bg.webp";

const API_BASE_URL = (
  import.meta.env.VITE_BASE_URL || "http://localhost:3000"
).replace(/\/+$/, "");

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const query = new URLSearchParams(window.location.search);
  const urlState = query.get("state");
  const [state, setState] = useState(urlState || "login");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setError("");
    setLoading(true);
    try {


      const endpoint =
        state === "login" ? "/api/users/login" : "/api/users/register";
      const payload =
        state === "login"
          ? { email: formData.email, password: formData.password }
          : formData;

      const { data } = await axios.post(`${API_BASE_URL}${endpoint}`, payload);
      if (data?.token) {
        localStorage.setItem("token", data.token);
      }
      dispatch(login({ token: data.token, user: data.user }));
      toast.success(data.message)
      navigate("/app");


    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#FCFBF7] px-4 py-10">
      {/* Full-screen background image layer */}
      <img
        src={loginBg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 h-full w-full object-cover opacity-40"
      />
      {/* Light warm-white translucent wash for readability */}
      <div className="pointer-events-none fixed inset-0 bg-[#FCFBF7]/30 backdrop-blur-[2px]" />

      {/* Brand Header */}
      <Link
        to="/"
        className="relative z-10 mb-6 flex items-center gap-2.5 transition-opacity hover:opacity-90"
      >
        <span className="size-9 rounded-lg bg-green-600 text-white font-bold text-lg flex items-center justify-center shadow-sm">
          R
        </span>
        <span className="text-2xl font-bold tracking-tight text-slate-900">
          Resumify
        </span>
      </Link>

      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 backdrop-blur-sm shadow-lg"
      >
        <div className="h-1 w-full bg-green-600" />
        <div className="p-8">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              {state === "login" ? "Welcome Back" : "Create Account"}
            </h1>
            <p className="text-sm text-slate-500 mt-1.5">
              {state === "login"
                ? "Sign in to access your resumes and builder"
                : "Get started with your ATS-ready resume"}
            </p>
          </div>

          <div className="space-y-4">
            {state !== "login" && (
              <div className="flex items-center gap-2.5 h-11 rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 focus-within:border-green-600 focus-within:bg-white focus-within:ring-2 focus-within:ring-green-600/15 transition">
                <User2Icon size={16} className="shrink-0 text-slate-400" />
                <input
                  type="text"
                  name="name"
                  placeholder="Full name"
                  className="w-full border-none bg-transparent outline-none ring-0 focus:ring-0 text-sm text-slate-900 placeholder:text-slate-400"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
            )}

            <div className="flex items-center gap-2.5 h-11 rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 focus-within:border-green-600 focus-within:bg-white focus-within:ring-2 focus-within:ring-green-600/15 transition">
              <Mail size={16} className="shrink-0 text-slate-400" />
              <input
                type="email"
                name="email"
                placeholder="Email address"
                className="w-full border-none bg-transparent outline-none ring-0 focus:ring-0 text-sm text-slate-900 placeholder:text-slate-400"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="flex items-center gap-2.5 h-11 rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 focus-within:border-green-600 focus-within:bg-white focus-within:ring-2 focus-within:ring-green-600/15 transition">
              <Lock size={16} className="shrink-0 text-slate-400" />
              <input
                type="password"
                name="password"
                placeholder="Password"
                className="w-full border-none bg-transparent outline-none ring-0 focus:ring-0 text-sm text-slate-900 placeholder:text-slate-400"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-600"
            >
              {error}
            </p>
          )}

          <div className="mt-3 text-right">
            <button
              className="text-xs font-medium text-green-600 hover:text-green-700 hover:underline transition-colors"
              type="button"
            >
              Forget password?
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-5 w-full rounded-xl bg-green-600 hover:bg-green-700 disabled:bg-green-500 disabled:cursor-not-allowed py-2.5 text-sm font-medium text-white shadow-sm transition flex items-center justify-center gap-2 cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                <span>
                  {state === "login" ? "Logging in..." : "Signing up..."}
                </span>
              </>
            ) : state === "login" ? (
              "Login"
            ) : (
              "Sign up"
            )}
          </button>

          <p
            onClick={() => {
              if (loading) return;
              setError("");
              setState((prev) => (prev === "login" ? "register" : "login"));
            }}
            className="mt-5 text-center text-sm text-slate-500 cursor-pointer"
          >
            {state === "login"
              ? "Don't have an account?"
              : "Already have an account?"}{" "}
            <span className="font-medium text-green-600 hover:text-green-700 hover:underline">
              {state === "login" ? "Sign up" : "Login"}
            </span>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Login;