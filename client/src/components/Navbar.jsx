import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../app/features/authSlice";

const Navbar = () => {
  const {user}=useSelector((state)=>state.auth)
  const dispatch =useDispatch()
  const navigate = useNavigate();
  const logoutUser = () => {
    localStorage.removeItem("token");
    dispatch(logout());
    navigate("/");
  };

  return (
    <div className="bg-white/95 backdrop-blur border-b border-slate-200/80 sticky top-0 z-20">
      <nav className="flex items-center justify-between max-w-7xl mx-auto px-4 sm:px-6 py-2.5 text-slate-800 transition-all">
        <Link to={"/"} className="flex items-center gap-2.5">
          <span className="size-8 rounded-lg bg-green-600 text-white font-bold text-base flex items-center justify-center shadow-sm">
            R
          </span>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            Resumify
          </span>
        </Link>
        <div className="flex items-center text-sm gap-3">
          <p className="max-sm:hidden bg-slate-100 text-slate-700 px-3.5 py-1.5 rounded-full font-medium border border-slate-200/80">
            Hi, {user?.name || "User"}
          </p>
          <button
            onClick={logoutUser}
            className="bg-white hover:bg-slate-900 hover:text-white hover:border-slate-900 text-slate-700 font-medium border border-slate-300 px-5 py-1.5 rounded-full active:scale-95 transition-all"
          >
            LogOut
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
