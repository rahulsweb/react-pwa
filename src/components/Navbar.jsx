import React from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium ${
      isActive ? "bg-blue-600 text-white" : "text-blue-600 hover:bg-blue-100"
    }`;

  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 right-0 z-50">
      <div className="max-w-4xl mx-auto flex justify-between items-center px-4 py-3">
        <Link to="/" className="text-xl font-bold text-blue-600">
          PWA Demo
        </Link>
        {/* <div className="space-x-2">
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <NavLink to="/users" className={linkClass}>Users</NavLink>
          <NavLink to="/posts" className={linkClass}>Posts</NavLink>
          <NavLink to="/about" className={linkClass}>About</NavLink>
        </div> */}
      </div>
    </nav>
  );
};

export default Navbar;
