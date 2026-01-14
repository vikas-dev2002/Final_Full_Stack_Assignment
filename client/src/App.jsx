"use client"

import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { useEffect } from "react"
import { setTheme } from "./redux/themeSlice"
import Navbar from "./components/Navbar"
import NotificationCenter from "./components/NotificationCenter"
import ProtectedRoute from "./components/ProtectedRoute"
import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard"
import PostGig from "./pages/PostGig"
import GigDetail from "./pages/GigDetail"
import AllGigs from "./pages/AllGigs"

function App() {
  const dispatch = useDispatch()
  const { mode } = useSelector((state) => state.theme)

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme-mode") || "light"
    dispatch(setTheme(savedTheme))
    document.documentElement.setAttribute("data-theme", savedTheme)
  }, [dispatch])

  return (
    <div data-theme={mode}>
      <Router>
        <Navbar />
        <NotificationCenter />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/post-gig"
            element={
              <ProtectedRoute>
                <PostGig />
              </ProtectedRoute>
            }
          />
          <Route path="/gigs" element={<AllGigs />} />
          <Route path="/gigs/:id" element={<GigDetail />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App
