"use client"

import { useDispatch, useSelector } from "react-redux"
import { Link, useNavigate } from "react-router-dom"
import { logout } from "../redux/authSlice"
import { toggleTheme } from "../redux/themeSlice"
import axiosInstance from "../api/axiosInstance"
import { motion } from "framer-motion"

export default function Navbar() {
  const { user } = useSelector((state) => state.auth)
  const { mode } = useSelector((state) => state.theme)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await axiosInstance.post("/auth/logout")
      dispatch(logout())
      navigate("/login")
    } catch (error) {
      console.error("Logout failed:", error)
    }
  }

  const handleThemeToggle = () => {
    dispatch(toggleTheme())
  }

  return (
    <motion.div
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
      className="navbar bg-base-100 shadow-md sticky top-0 z-50 transition-colors duration-300"
    >
      <div className="flex-1">
        <Link to="/" className="btn btn-ghost text-xl font-bold text-primary">
          GigFlow
        </Link>
      </div>

      <div className="flex-none gap-2 md:gap-4">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleThemeToggle}
          className="btn btn-ghost btn-circle"
          title={`Switch to ${mode === "light" ? "dark" : "light"} mode`}
        >
          {mode === "light" ? (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"></path>
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.536l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.707.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zm5.657 9.193l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zM5 17a1 1 0 100-2H4a1 1 0 100 2h1z"
                clipRule="evenodd"
              ></path>
            </svg>
          )}
        </motion.button>

        {user ? (
          <>
            <Link to="/dashboard" className="btn btn-ghost hidden sm:flex">
              Dashboard
            </Link>
            <Link to="/post-gig" className="btn btn-primary btn-sm md:btn-md">
              Post a Gig
            </Link>
            <div className="dropdown dropdown-end">
              <button className="btn btn-ghost btn-circle avatar">
                <div className="w-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              </button>
              <ul className="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-52">
                <li>
                  <a>{user.name}</a>
                </li>
                <li>
                  <a>{user.email}</a>
                </li>
                <li>
                  <button onClick={handleLogout}>Logout</button>
                </li>
              </ul>
            </div>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-ghost btn-sm md:btn-md">
              Login
            </Link>
            <Link to="/register" className="btn btn-primary btn-sm md:btn-md">
              Sign Up
            </Link>
          </>
        )}
      </div>
    </motion.div>
  )
}
