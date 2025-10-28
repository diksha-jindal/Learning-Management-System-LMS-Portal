import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const user = localStorage.getItem("lms_user");

  const handleLogout = () => {
    localStorage.removeItem("lms_user");
    navigate("/");
  };

  return (
    <nav className="bg-white shadow">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold">LMS Portal</Link>
        <div className="flex items-center gap-4">
          <Link to="/courses" className="hover:text-indigo-600">Courses</Link>
          {user ? (
            <>
              <Link to="/dashboard" className="hover:text-indigo-600">Dashboard</Link>
              <button onClick={handleLogout} className="bg-red-500 text-white px-3 py-1 rounded">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm border px-3 py-1 rounded">Login</Link>
              <Link to="/register" className="text-sm bg-indigo-600 text-white px-3 py-1 rounded">Sign up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
