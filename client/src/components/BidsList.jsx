"use client"

import { useState, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import axiosInstance from "../api/axiosInstance"
import { useSocket } from "../hooks/useSocket"
import { motion } from "framer-motion"

export default function BidsList({ bids, gigId, onBidHired }) {
  const [hiring, setHiring] = useState(null)
  const [error, setError] = useState(null)
  const [localBids, setLocalBids] = useState(bids)
  const socket = useSocket()
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)

  useEffect(() => {
    setLocalBids(bids)
  }, [bids])

  const handleHire = async (bidId, freelancerId, freelancerName) => {
    try {
      setHiring(bidId)
      setError(null)
      await axiosInstance.patch(`/bids/${bidId}/hire`)

      // Emit real-time notification to freelancer
      if (socket) {
        socket.emit("hire_freelancer", {
          freelancerId,
          freelancerName,
          gigTitle: "Your gig title here", // You'd fetch this from gig data
        })
      }

      // Update local bids
      setLocalBids(
        localBids.map((bid) => ({
          ...bid,
          status: bid._id === bidId ? "hired" : bid.status === "pending" ? "rejected" : bid.status,
        })),
      )

      onBidHired()
    } catch (err) {
      setError(err.response?.data?.message || "Failed to hire freelancer")
    } finally {
      setHiring(null)
    }
  }

  if (error) {
    return (
      <div className="alert alert-error mb-4">
        <span>{error}</span>
      </div>
    )
  }

  return (
    <div className="space-y-4 mt-6">
      {localBids.map((bid, idx) => (
        <motion.div
          key={bid._id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: idx * 0.1 }}
          className={`card ${bid.status === "hired" ? "bg-green-50 border-2 border-green-500" : "bg-gray-50"}`}
        >
          <div className="card-body">
            <div className="flex justify-between items-start gap-4">
              <div className="flex-1">
                <h3 className="font-bold text-lg mb-2">{bid.freelancerId.name}</h3>
                <p className="text-gray-600 mb-4">{bid.message}</p>
                <div className="flex gap-4 items-center">
                  <span className="badge badge-primary">₹{bid.bidAmount}</span>
                  <span
                    className={`badge ${
                      bid.status === "hired"
                        ? "badge-success"
                        : bid.status === "rejected"
                          ? "badge-error"
                          : "badge-info"
                    }`}
                  >
                    {bid.status.charAt(0).toUpperCase() + bid.status.slice(1)}
                  </span>
                </div>
              </div>

              {bid.status === "pending" && (
                <button
                  onClick={() => handleHire(bid._id, bid.freelancerId._id, bid.freelancerId.name)}
                  className="btn btn-primary btn-sm"
                  disabled={hiring === bid._id}
                >
                  {hiring === bid._id ? <span className="loading loading-spinner loading-sm"></span> : "Hire"}
                </button>
              )}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
