import { useState } from "react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <section className="bg-[url('https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/hero/gridBackground.png')] w-full bg-no-repeat bg-cover bg-center text-sm pb-44 font-['Poppins',sans-serif]">
      {/* Navigation */}
      <nav className="flex items-center justify-between p-4 md:px-16 lg:px-24 xl:px-32 md:py-6 w-full">
        <Link to="/" className="flex items-center gap-2.5 font-bold text-xl text-slate-900 tracking-tight">
          <img src="favicon.ico" alt="Resumify Logo" className="h-9 w-auto" />
          <span>Resumify</span>
        </Link>

        {/* Mobile & Desktop Links */}
        <div
          className={`max-md:absolute max-md:top-0 max-md:left-0 max-md:transition-all max-md:duration-300 max-md:overflow-hidden max-md:h-full max-md:bg-white/50 max-md:backdrop-blur max-md:flex-col max-md:justify-center flex items-center gap-8 font-medium ${
            isMenuOpen ? "max-md:w-full" : "max-md:w-0"
          }`}
        >
          <a href="#" className="hover:text-gray-600">
            Home
          </a>

          {/* Dropdown Menu */}
          <div className="relative group flex items-center gap-1 cursor-pointer">
            <span>Products</span>
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="m4.5 7.2 3.793 3.793a1 1 0 0 0 1.414 0L13.5 7.2"
                stroke="#050040"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="absolute bg-white font-normal flex flex-col gap-2 w-max rounded-lg p-4 top-36 left-0 opacity-0 -translate-y-full group-hover:top-44 group-hover:opacity-100 transition-all duration-300">
              <a
                href="#"
                className="hover:translate-x-1 hover:text-slate-500 transition-all"
              >
                Templates
              </a>
              <a
                href="#"
                className="hover:translate-x-1 hover:text-slate-500 transition-all"
              >
                UI Components
              </a>
              <a
                href="#"
                className="hover:translate-x-1 hover:text-slate-500 transition-all"
              >
                Mobile Apps
              </a>
              <a
                href="#"
                className="hover:translate-x-1 hover:text-slate-500 transition-all"
              >
                Web Apps
              </a>
            </div>
          </div>

          <a href="#" className="hover:text-gray-600">
            Stories
          </a>
          <a href="#" className="hover:text-gray-600">
            Pricing
          </a>

          {/* Close Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(false)}
            className="md:hidden bg-gray-800 hover:bg-black text-white p-2 rounded-md aspect-square font-medium transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        {/* Desktop CTA Button */}
        <Link
          to="/login"
          className="hidden md:block bg-gray-800 hover:bg-black text-white px-6 py-3 rounded-full font-medium transition text-center"
        >
          Login
        </Link>

        {/* Open Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(true)}
          className="md:hidden bg-gray-800 hover:bg-black text-white p-2 rounded-md aspect-square font-medium transition"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 12h16" />
            <path d="M4 18h16" />
            <path d="M4 6h16" />
          </svg>
        </button>
      </nav>

      {/* Announcement Pill */}
      <div className="flex items-center gap-2 border border-slate-300 hover:border-slate-400/70 rounded-full w-max mx-auto px-4 py-2 mt-40 md:mt-32">
        <span>Used by 1000+ users</span>
        <button className="flex items-center gap-1 font-medium">
          <span>Read more</span>
          <svg
            width="19"
            height="19"
            viewBox="0 0 19 19"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3.959 9.5h11.083m0 0L9.501 3.958M15.042 9.5l-5.541 5.54"
              stroke="#050040"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {/* Hero Content */}
      <h5 className="text-4xl md:text-7xl font-medium max-w-[850px] text-center mx-auto mt-8">
        Land Your Dream Jobs with AI Powered Resume
      </h5>

      <p className="text-sm md:text-base mx-auto max-w-2xl text-center mt-6 max-md:px-2">
        Create,edit and Download Professional Resumes with AI Powered Assistance
      </p>

      {/* Hero Buttons */}
      <div className="mx-auto w-full flex items-center justify-center gap-3 mt-4">
        <Link
          to="/app"
          className="bg-slate-800 hover:bg-black text-white px-6 py-3 rounded-full font-medium transition"
        >
          Get Started
        </Link>
        <button className="flex items-center gap-2 border border-slate-300 hover:bg-slate-200/30 rounded-full px-6 py-3">
          <span>Learn More</span>
          <svg
            width="6"
            height="8"
            viewBox="0 0 6 8"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1.25.5 4.75 4l-3.5 3.5"
              stroke="#050040"
              strokeOpacity=".4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
      {/* Trusted Brands Section */}
      <div className="mt-16 flex flex-col items-center justify-center gap-4 text-center">
        <p className="text-xs md:text-sm font-medium text-slate-400 tracking-wide">
          Trusting by leading brands, including
        </p>

        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
          {/* Instagram */}
          <span className="flex items-center gap-1.5 font-semibold text-slate-700 text-base md:text-lg">
            <svg
              className="w-5 h-5 text-slate-600"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
            <span>Instagram</span>
          </span>

          {/* Framer */}
          <span className="flex items-center gap-1.5 font-semibold text-slate-700 text-base md:text-lg">
            <svg
              className="w-5 h-5 text-slate-600"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z" />
            </svg>
            <span>Framer</span>
          </span>

          {/* Microsoft */}
          <span className="flex items-center gap-2 font-semibold text-slate-700 text-base md:text-lg">
            <div className="grid grid-cols-2 gap-0.5 w-4 h-4">
              <div className="bg-slate-600 w-full h-full"></div>
              <div className="bg-slate-600 w-full h-full"></div>
              <div className="bg-slate-600 w-full h-full"></div>
              <div className="bg-slate-600 w-full h-full"></div>
            </div>
            <span>Microsoft</span>
          </span>

          {/* Huawei */}
          <span className="flex items-center gap-1.5 font-semibold text-slate-700 text-base md:text-lg">
            <svg
              className="w-5 h-5 text-slate-600"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2l2.5 5.5L20 10l-4.5 4 1.5 6L12 17l-5 3 1.5-6L4 10l5.5-2.5z" />
            </svg>
            <span>HUAWEI</span>
          </span>

          {/* Walmart */}
          <span className="flex items-center gap-1.5 font-semibold text-slate-700 text-base md:text-lg">
            <svg
              className="w-5 h-5 text-slate-600"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path
                d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
            <span>Walmart</span>
          </span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
