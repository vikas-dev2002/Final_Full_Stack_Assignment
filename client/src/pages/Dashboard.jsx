"use client"

import { useState, useEffect } from "react"
import { useSelector } from "react-redux"
import { Link } from "react-router-dom"
import axiosInstance from "../api/axiosInstance"
import { motion } from "framer-motion"

export default function Dashboard() {
  const { user } = useSelector((state) => state.auth)
  const { mode } = useSelector((state) => state.theme)
  const [myGigs, setMyGigs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchMyGigs()
  }, [])

  const fetchMyGigs = async () => {
    try {
      setLoading(true)
      const response = await axiosInstance.get("/gigs/user/my-gigs")
      setMyGigs(response.data.gigs)
      setError(null)
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch gigs")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className={`min-h-screen py-12 px-4 transition-colors duration-300 ${
        mode === "dark" ? "bg-gray-900" : "bg-gray-50"
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h1
            className={`text-4xl font-bold mb-2 transition-colors duration-300 ${
              mode === "dark" ? "text-white" : "text-gray-900"
            }`}
          >
            Welcome, {user?.name}!
          </h1>
          <p
            className={`text-lg mb-8 transition-colors duration-300 ${
              mode === "dark" ? "text-gray-400" : "text-gray-600"
            }`}
          >
            Manage your gigs and bids
          </p>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link to="/post-gig" className="btn btn-primary btn-lg">
              Post a New Gig
            </Link>
          </motion.div>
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

        <h2
          className={`text-2xl font-bold mb-6 transition-colors duration-300 ${
            mode === "dark" ? "text-white" : "text-gray-900"
          }`}
        >
          My Posted Gigs
        </h2>

        {loading ? (
          <div className="flex justify-center items-center min-h-64">
            <span className="loading loading-spinner loading-lg"></span>
          </div>
        ) : myGigs.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`alert transition-colors duration-300 ${mode === "dark" ? "alert-info bg-blue-900 text-white" : ""}`}
          >
            <span>You haven't posted any gigs yet. Start by posting your first gig!</span>
          </motion.div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myGigs.map((gig, idx) => (
              <motion.div
                key={gig._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                transition={{ delay: idx * 0.1 }}
                className={`card shadow-lg hover:shadow-xl transition-all duration-300 ${
                  mode === "dark" ? "bg-gray-800 text-white" : "bg-white"
                }`}
              >
                <div className="card-body">
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <h2 className="card-title text-lg line-clamp-2 flex-1">{gig.title}</h2>
                    <span className="badge badge-sm badge-outline">{gig.level}</span>
                  </div>
                  <p className={`line-clamp-2 ${mode === "dark" ? "text-gray-400" : "text-gray-600"}`}>
                    {gig.description}
                  </p>

                  {gig.skills && gig.skills.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {gig.skills.slice(0, 2).map((skill, i) => (
                        <span key={i} className="badge badge-xs">
                          {skill}
                        </span>
                      ))}
                      {gig.skills.length > 2 && <span className="badge badge-xs">+{gig.skills.length - 2}</span>}
                    </div>
                  )}

                  <div
                    className={`flex justify-between items-center mt-4 pt-4 border-t ${
                      mode === "dark" ? "border-gray-700" : ""
                    }`}
                  >
                    <div>
                      <span className="badge badge-primary badge-lg">₹{gig.budget}</span>
                      <span className={`badge ml-2 ${gig.status === "open" ? "badge-success" : "badge-warning"}`}>
                        {gig.status === "open" ? "Open" : "Assigned"}
                      </span>
                    </div>
                    <Link to={`/gigs/${gig._id}`} className="btn btn-primary btn-sm">
                      View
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
