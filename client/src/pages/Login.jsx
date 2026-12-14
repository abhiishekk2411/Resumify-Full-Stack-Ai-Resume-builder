import axios from "axios";
import { Loader2, Lock, Mail, User2Icon } from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login } from "../app/features/authSlice";
import toast from "react-hot-toast";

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
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-linear-to-br from-green-50/90 via-white to-emerald-50/80 px-4">
      {/* Ambient Green Glows (matching Home HeroSection) */}
      <div className="pointer-events-none absolute -top-24 -left-24 size-96 rounded-full bg-green-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 size-96 rounded-full bg-emerald-300/25 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 size-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-200/20 blur-3xl" />

      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full sm:w-100 text-center border border-green-200/70 rounded-2xl px-8 py-10 bg-white/85 backdrop-blur-md shadow-xl shadow-green-900/5"
      >
        <h1 className="text-gray-900 text-3xl font-medium">
          {state === "login" ? "Login" : "Sign up"}
        </h1>
        <p className="text-gray-500 text-sm mt-2">
          Please {state} to continue
        </p>

        {state !== "login" && (
          <div className="flex items-center mt-6 w-full bg-white border border-gray-300/80 focus-within:border-green-500 h-12 rounded-full overflow-hidden pl-6 pr-4 gap-2 transition-colors">
            <User2Icon size={16} color="#6B7280" />
            <input
              type="text"
              name="name"
              placeholder="Name"
              className="w-full border-none outline-none ring-0 text-sm"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
        )}

        <div className="flex items-center w-full mt-4 bg-white border border-gray-300/80 focus-within:border-green-500 h-12 rounded-full overflow-hidden pl-6 pr-4 gap-2 transition-colors">
          <Mail size={14} color="#6B7280" />
          <input
            type="email"
            name="email"
            placeholder="Email id"
            className="w-full border-none outline-none ring-0 text-sm"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="flex items-center mt-4 w-full bg-white border border-gray-300/80 focus-within:border-green-500 h-12 rounded-full overflow-hidden pl-6 pr-4 gap-2 transition-colors">
          <Lock size={14} color="#6B7280" />
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full border-none outline-none ring-0 text-sm"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        {error && (
          <p
            role="alert"
            className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-600"
          >
            {error}
          </p>
        )}

        <div className="mt-4 text-left text-green-600">
          <button className="text-sm hover:underline" type="button">
            Forget password?
          </button>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-4 w-full h-11 rounded-full text-white font-medium bg-green-500 hover:bg-green-600 disabled:bg-green-400 disabled:cursor-not-allowed shadow-md shadow-green-500/20 transition-all cursor-pointer flex items-center justify-center gap-2"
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
          className="text-gray-500 text-sm mt-4 cursor-pointer"
        >
          {state === "login"
            ? "Don't have an account?"
            : "Already have an account?"}{" "}
          <span className="text-green-600 font-medium hover:underline">
            click here
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;