import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import Login from "./Login";
import {useSelector} from "react-redux"

const Layout = () => {
  const { user, loading } = useSelector((state) => state.auth || {});

  if (loading) {
    return <Loader />;
  }

  return (
    <div>
      {
        user ? (
          <div className="bg-gray-50 min-h-screen">

        <Navbar />
        <Outlet />
      </div>
        ):<Login />
      }
      
    </div>
  );
};

export default Layout;
