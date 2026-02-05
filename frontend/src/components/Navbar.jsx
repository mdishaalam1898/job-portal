import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaBars, FaXmark } from "react-icons/fa6";
import useAuth from "../hooks/useAuth";

const Navbar = () => {
  const { user, loading, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDashboard, setOpenDashboard] = useState(false);


  if (loading) return null; 

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <NavLink
          to="/"
          className="flex items-center gap-2 text-2xl font-bold text-indigo-600"
        >
          <span className="bg-indigo-600 text-white px-3 py-1 rounded-lg">
            JP
          </span>
          Job Portal
        </NavLink>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 items-center">
          <NavLink to="/" className="nav-link">
            Search Jobs
          </NavLink>
          <NavLink to="/salary" className="nav-link">
            Salary
          </NavLink>

          {user && (
            <div className="relative">
              <button
                onClick={() => setOpenDashboard(!openDashboard)}
                className="nav-link flex items-center gap-1"
              >
                Dashboard
              </button>

              {openDashboard && (
                <div
                  className="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg z-50"
                  onMouseLeave={() => setOpenDashboard(false)}
                >
                  <NavLink
                    to="/profile"
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setOpenDashboard(false)}
                  >
                    Profile
                  </NavLink>

                  <NavLink
                    to="/my-applications"
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setOpenDashboard(false)}
                  >
                    My Applications
                  </NavLink>

                  <NavLink
                    to="/my-job"
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setOpenDashboard(false)}
                  >
                    My Jobs
                  </NavLink>

                  <NavLink
                    to="/post-job"
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setOpenDashboard(false)}
                  >
                    Post Job
                  </NavLink>
                </div>
              )}
            </div>
          )}
        </ul>

        {/* Auth Buttons */}
        <div className="hidden md:flex gap-4">
          {!user ? (
            <>
              <NavLink to="/login" className="btn-outline">
                Login
              </NavLink>
              <NavLink to="/signup" className="btn-primary">
                Sign Up
              </NavLink>
            </>
          ) : (
            <button onClick={logout} className="btn-danger">
              Logout
            </button>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-2xl text-indigo-600"
        >
          {isMenuOpen ? <FaXmark /> : <FaBars />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t shadow-md">
          <ul className="flex flex-col p-4 gap-4">
            <NavLink to="/" onClick={() => setIsMenuOpen(false)}>
              Search Jobs
            </NavLink>
            <NavLink to="/salary" onClick={() => setIsMenuOpen(false)}>
              Salary
            </NavLink>

            {user && (
              <>
                <NavLink to="/my-job" onClick={() => setIsMenuOpen(false)}>
                  My Jobs
                </NavLink>
                <NavLink to="/post-job" onClick={() => setIsMenuOpen(false)}>
                  Post Job
                </NavLink>

                <NavLink
                  to="/my-applications"
                  onClick={() => setIsMenuOpen(false)}
                  className="nav-link"
                >
                  My Applications
                </NavLink>
                <NavLink
                  to="/profile"
                  onClick={() => setIsMenuOpen(false)}
                  className="nav-link"
                >
                  Profile
                </NavLink>
              </>
            )}

            {!user ? (
              <>
                <NavLink to="/login">Login</NavLink>
                <NavLink to="/signup">Sign Up</NavLink>
              </>
            ) : (
              <button onClick={logout} className="text-red-500 font-semibold">
                Logout
              </button>
            )}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
