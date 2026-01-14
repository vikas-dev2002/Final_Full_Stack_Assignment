"use client"

import { useState, useEffect } from "react"
import { useParams } from "react-router-dom"
import { useSelector } from "react-redux"
import axiosInstance from "../api/axiosInstance"
import { motion } from "framer-motion"
import BidForm from "../components/BidForm"
import BidsList from "../components/BidsList"

export default function GigDetail() {
  const { id } = useParams()
  const { user } = useSelector((state) => state.auth)
  const { mode } = useSelector((state) => state.theme)
  const [gig, setGig] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showBids, setShowBids] = useState(false)
  const [bids, setBids] = useState([])
  const [refreshBids, setRefreshBids] = useState(false)

  useEffect(() => {
    fetchGigDetail()
  }, [id])

  useEffect(() => {
    if (gig && user && gig.ownerId._id === user.id) {
      fetchBids()
    }
  }, [gig, user, refreshBids])

  const fetchGigDetail = async () => {
    try {
      setLoading(true)
      const response = await axiosInstance.get(`/gigs/${id}`)
      setGig(response.data.gig)
      setError(null)
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch gig")
    } finally {
      setLoading(false)
    }
  }

  const fetchBids = async () => {
    try {
      const response = await axiosInstance.get(`/bids/${id}`)
      setBids(response.data.bids)
    } catch (err) {
      console.error("Failed to fetch bids:", err)
    }
  }

  const isOwner = user && gig && gig.ownerId._id === user.id
  const canBid = user && gig && gig.ownerId._id !== user.id && gig.status === "open"

  if (loading) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center transition-colors duration-300 ${
          mode === "dark" ? "bg-gray-900" : "bg-gray-50"
        }`}
      >
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    )
  }

  if (error || !gig) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center transition-colors duration-300 ${
          mode === "dark" ? "bg-gray-900" : "bg-gray-50"
        }`}
      >
        <div className="alert alert-error max-w-md">
          <span>{error || "Gig not found"}</span>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`min-h-screen py-12 px-4 transition-colors duration-300 ${
        mode === "dark" ? "bg-gray-900" : "bg-gray-50"
      }`}
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className={`card shadow-2xl mb-6 transition-colors duration-300 ${
            mode === "dark" ? "bg-gray-800 text-white" : "bg-white"
          }`}
        >
          <div className="card-body">
            <div className="flex justify-between items-start gap-4 mb-6 flex-wrap">
              <div className="flex-1 min-w-0">
                <h1 className="text-4xl font-bold mb-4">{gig.title}</h1>
                <div className="flex gap-2 flex-wrap mb-4">
                  <span className="badge badge-lg badge-primary">₹{gig.budget}</span>
                  <span className={`badge badge-lg ${gig.status === "open" ? "badge-success" : "badge-warning"}`}>
                    {gig.status === "open" ? "Open" : "Assigned"}
                  </span>
                  <span className="badge badge-lg badge-outline">{gig.category}</span>
                  <span className="badge badge-lg badge-outline">{gig.level}</span>
                </div>
              </div>
            </div>

            <div className={`divider ${mode === "dark" ? "bg-gray-700" : ""}`}></div>

            <h2 className="text-2xl font-bold mb-4">About this gig</h2>
            <p className={`leading-relaxed mb-8 text-lg ${mode === "dark" ? "text-gray-300" : "text-gray-700"}`}>
              {gig.description}
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className={`p-4 rounded-lg ${mode === "dark" ? "bg-gray-700" : "bg-gray-100"}`}
              >
                <p className={`text-sm font-semibold mb-2 ${mode === "dark" ? "text-gray-300" : "text-gray-600"}`}>
                  Estimated Time
                </p>
                <p className="text-lg font-bold capitalize">{gig.estimatedTime?.replace(/-/g, " ")}</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className={`p-4 rounded-lg ${mode === "dark" ? "bg-gray-700" : "bg-gray-100"}`}
              >
                <p className={`text-sm font-semibold mb-2 ${mode === "dark" ? "text-gray-300" : "text-gray-600"}`}>
                  Budget Range
                </p>
                <p className="text-lg font-bold">
                  ₹{gig.minBidAmount || "Any"} - {gig.maxBidAmount ? `₹${gig.maxBidAmount}` : "Negotiable"}
                </p>
              </motion.div>

              {gig.deadline && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className={`p-4 rounded-lg ${mode === "dark" ? "bg-gray-700" : "bg-gray-100"}`}
                >
                  <p className={`text-sm font-semibold mb-2 ${mode === "dark" ? "text-gray-300" : "text-gray-600"}`}>
                    Deadline
                  </p>
                  <p className="text-lg font-bold">{new Date(gig.deadline).toLocaleDateString()}</p>
                </motion.div>
              )}

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className={`p-4 rounded-lg ${mode === "dark" ? "bg-gray-700" : "bg-gray-100"}`}
              >
                <p className={`text-sm font-semibold mb-2 ${mode === "dark" ? "text-gray-300" : "text-gray-600"}`}>
                  Posted Date
                </p>
                <p className="text-lg font-bold">{new Date(gig.createdAt).toLocaleDateString()}</p>
              </motion.div>
            </div>

            {/* Skills section */}
            {gig.skills && gig.skills.length > 0 && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <h3 className="text-xl font-bold mb-4">Required Skills</h3>
                <div className="flex flex-wrap gap-3 mb-8">
                  {gig.skills.map((skill, idx) => (
                    <motion.span
                      key={idx}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + idx * 0.05 }}
                      className="badge badge-lg badge-primary"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Client info */}
            <div className={`divider ${mode === "dark" ? "bg-gray-700" : ""}`}></div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className={`p-6 rounded-lg ${mode === "dark" ? "bg-gray-700" : "bg-gray-100"}`}
            >
              <p className={`text-sm font-semibold mb-3 ${mode === "dark" ? "text-gray-300" : "text-gray-600"}`}>
                Posted by
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg">
                  {gig.ownerId.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-semibold text-lg">{gig.ownerId.name}</p>
                  <p className={mode === "dark" ? "text-gray-400" : "text-gray-600"}>{gig.ownerId.email}</p>
                </div>
              </div>
            </motion.div>

            {isOwner && gig.status === "assigned" && gig.hiredBidId && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="alert alert-success mt-6"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="stroke-current shrink-0 h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
                <span>You have successfully hired a freelancer for this gig!</span>
              </motion.div>
            )}
          </div>
        </motion.div>

        {canBid && <BidForm gigId={id} onBidSubmitted={() => fetchGigDetail()} />}

        {isOwner && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className={`card shadow-2xl transition-colors duration-300 ${
              mode === "dark" ? "bg-gray-800 text-white" : "bg-white"
            }`}
          >
            <div className="card-body">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">Bids Received ({bids.length})</h2>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setShowBids(!showBids)
                    setRefreshBids(!refreshBids)
                  }}
                  className="btn btn-sm btn-outline"
                >
                  {showBids ? "Hide" : "Show"}
                </motion.button>
              </div>

              {showBids && bids.length > 0 && (
                <BidsList bids={bids} gigId={id} onBidHired={() => setRefreshBids(!refreshBids)} />
              )}

              {showBids && bids.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={`alert transition-colors duration-300 ${
                    mode === "dark" ? "alert-info bg-blue-900 text-white" : ""
                  }`}
                >
                  <span>No bids yet. Share your gig to attract freelancers!</span>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
