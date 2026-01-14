"use client"

import { useState } from "react"
import axiosInstance from "../api/axiosInstance"
import { motion } from "framer-motion"

export default function BidForm({ gigId, onBidSubmitted }) {
  const [formData, setFormData] = useState({
    message: "",
    bidAmount: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      await axiosInstance.post("/bids", {
        gigId,
        ...formData,
      })
      setSuccess(true)
      setFormData({ message: "", bidAmount: "" })
      setTimeout(() => {
        setSuccess(false)
        onBidSubmitted()
      }, 2000)
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit bid")
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="card bg-white shadow-xl mb-6"
    >
      <div className="card-body">
        <h2 className="card-title text-2xl font-bold mb-6">Submit Your Bid</h2>

        {error && (
          <div className="alert alert-error mb-4">
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="alert alert-success mb-4">
            <span>Bid submitted successfully!</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Your Proposal</span>
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell the client why you're the best fit for this project..."
              className="textarea textarea-bordered"
              rows="5"
              required
            ></textarea>
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Your Bid Amount (₹)</span>
            </label>
            <input
              type="number"
              name="bidAmount"
              value={formData.bidAmount}
              onChange={handleChange}
              placeholder="5000"
              className="input input-bordered"
              min="0"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-full mt-6" disabled={loading}>
            {loading ? <span className="loading loading-spinner"></span> : "Submit Bid"}
          </button>
        </form>
      </div>
    </motion.div>
  )
}
