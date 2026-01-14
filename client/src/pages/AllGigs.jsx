"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { useSelector } from "react-redux"
import axiosInstance from "../api/axiosInstance"
import { motion } from "framer-motion"

export default function AllGigs() {
  const { mode } = useSelector((state) => state.theme)
  const [gigs, setGigs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState("")
  const [filters, setFilters] = useState({
    category: "",
    level: "",
  })

  useEffect(() => {
    fetchGigs()
  }, [search, filters])

  const fetchGigs = async () => {
    try {
      setLoading(true)
      const params = { search: search || undefined }
      if (filters.category) params.category = filters.category
      if (filters.level) params.level = filters.level

      const response = await axiosInstance.get("/gigs", { params })
      setGigs(response.data.gigs)
      setError(null)
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch gigs")
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value })
  }

  return (
    <div
      className={`min-h-screen py-12 px-4 transition-colors duration-300 ${
        mode === "dark" ? "bg-gray-900" : "bg-gray-50"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h1
            className={`text-4xl font-bold mb-8 transition-colors duration-300 ${
              mode === "dark" ? "text-white" : "text-gray-900"
            }`}
          >
            Browse All Gigs
          </h1>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="form-control flex-1">
              <input
                type="text"
                placeholder="Search gigs by title..."
                className={`input input-bordered transition-colors duration-300 ${
                  mode === "dark" ? "bg-gray-800 text-white border-gray-600" : ""
                }`}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              name="category"
              value={filters.category}
              onChange={handleFilterChange}
              className={`select select-bordered max-w-xs transition-colors duration-300 ${
                mode === "dark" ? "bg-gray-800 text-white border-gray-600" : ""
              }`}
            >
              <option value="">All Categories</option>
              <option value="web-development">Web Development</option>
              <option value="mobile-app">Mobile App</option>
              <option value="design">Design</option>
              <option value="writing">Writing</option>
              <option value="marketing">Marketing</option>
              <option value="data-science">Data Science</option>
            </select>

            <select
              name="level"
              value={filters.level}
              onChange={handleFilterChange}
              className={`select select-bordered max-w-xs transition-colors duration-300 ${
                mode === "dark" ? "bg-gray-800 text-white border-gray-600" : ""
              }`}
            >
              <option value="">All Levels</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="expert">Expert</option>
            </select>
          </div>
        </motion.div>

        {error && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="alert alert-error mb-6"
          >
            <span>{error}</span>
          </motion.div>
        )}

        {loading ? (
          <div className="flex justify-center items-center min-h-64">
            <span className="loading loading-spinner loading-lg"></span>
          </div>
        ) : gigs.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`alert transition-colors duration-300 ${
              mode === "dark" ? "alert-info bg-blue-900 text-white" : ""
            }`}
          >
            <span>No gigs found. Try a different search or check back later!</span>
          </motion.div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gigs.map((gig, idx) => (
              <motion.div
                key={gig._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className={`card shadow-lg hover:shadow-2xl transition-all duration-300 ${
                  mode === "dark" ? "bg-gray-800 text-white" : "bg-white"
                }`}
              >
                <div className="card-body">
                  <div className="flex justify-between items-start gap-2">
                    <h2 className="card-title text-lg line-clamp-2 flex-1">{gig.title}</h2>
                    <span className="badge badge-primary">{gig.level}</span>
                  </div>

                  <p className={`line-clamp-3 ${mode === "dark" ? "text-gray-300" : "text-gray-600"}`}>
                    {gig.description}
                  </p>

                  {gig.skills && gig.skills.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {gig.skills.slice(0, 3).map((skill, i) => (
                        <span key={i} className="badge badge-sm badge-outline">
                          {skill}
                        </span>
                      ))}
                      {gig.skills.length > 3 && <span className="badge badge-sm">+{gig.skills.length - 3}</span>}
                    </div>
                  )}

                  <div
                    className={`flex justify-between items-center mt-4 pt-4 border-t ${
                      mode === "dark" ? "border-gray-700" : ""
                    }`}
                  >
                    <div>
                      <span className="badge badge-primary badge-lg">₹{gig.budget}</span>
                      <p className={`text-xs mt-2 ${mode === "dark" ? "text-gray-400" : "text-gray-500"}`}>
                        {gig.estimatedTime}
                      </p>
                    </div>
                    <Link to={`/gigs/${gig._id}`} className="btn btn-primary btn-sm">
                      View Details
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
