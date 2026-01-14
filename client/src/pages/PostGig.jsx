"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"
import axiosInstance from "../api/axiosInstance"
import { motion } from "framer-motion"

export default function PostGig() {
  const { mode } = useSelector((state) => state.theme)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    budget: "",
    category: "web-development",
    skills: "",
    deadline: "",
    level: "intermediate",
    estimatedTime: "1-2-weeks",
    minBidAmount: "",
    maxBidAmount: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const submitData = {
        ...formData,
        skills: formData.skills
          .split(",")
          .map((s) => s.trim())
          .filter((s) => s),
        minBidAmount: formData.minBidAmount ? Number(formData.minBidAmount) : 0,
        maxBidAmount: formData.maxBidAmount ? Number(formData.maxBidAmount) : undefined,
      }
      await axiosInstance.post("/gigs", submitData)
      navigate("/dashboard")
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create gig")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className={`min-h-screen py-12 px-4 transition-colors duration-300 ${
        mode === "dark" ? "bg-gray-900" : "bg-gradient-to-br from-blue-50 to-indigo-100"
      }`}
    >
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className={`card shadow-2xl transition-colors duration-300 ${
            mode === "dark" ? "bg-gray-800 text-white" : "bg-white"
          }`}
        >
          <div className="card-body">
            <h1 className="card-title text-3xl font-bold mb-6">Post a New Gig</h1>

            {error && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="alert alert-error mb-6"
              >
                <span>{error}</span>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold text-lg">Gig Title</span>
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g., Build a React Dashboard"
                  className={`input input-bordered text-base transition-colors duration-300 ${
                    mode === "dark" ? "bg-gray-700 text-white border-gray-600" : ""
                  }`}
                  required
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold text-lg">Description</span>
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe your gig in detail..."
                  className={`textarea textarea-bordered text-base transition-colors duration-300 ${
                    mode === "dark" ? "bg-gray-700 text-white border-gray-600" : ""
                  }`}
                  rows="6"
                  required
                ></textarea>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Budget (₹)</span>
                  </label>
                  <input
                    type="number"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    placeholder="5000"
                    className={`input input-bordered transition-colors duration-300 ${
                      mode === "dark" ? "bg-gray-700 text-white border-gray-600" : ""
                    }`}
                    min="0"
                    required
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Min Bid Amount (₹)</span>
                  </label>
                  <input
                    type="number"
                    name="minBidAmount"
                    value={formData.minBidAmount}
                    onChange={handleChange}
                    placeholder="1000"
                    className={`input input-bordered transition-colors duration-300 ${
                      mode === "dark" ? "bg-gray-700 text-white border-gray-600" : ""
                    }`}
                    min="0"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Category</span>
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className={`select select-bordered transition-colors duration-300 ${
                      mode === "dark" ? "bg-gray-700 text-white border-gray-600" : ""
                    }`}
                  >
                    <option value="web-development">Web Development</option>
                    <option value="mobile-app">Mobile App</option>
                    <option value="design">Design</option>
                    <option value="writing">Writing</option>
                    <option value="marketing">Marketing</option>
                    <option value="data-science">Data Science</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Level</span>
                  </label>
                  <select
                    name="level"
                    value={formData.level}
                    onChange={handleChange}
                    className={`select select-bordered transition-colors duration-300 ${
                      mode === "dark" ? "bg-gray-700 text-white border-gray-600" : ""
                    }`}
                  >
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="expert">Expert</option>
                  </select>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Est. Time</span>
                  </label>
                  <select
                    name="estimatedTime"
                    value={formData.estimatedTime}
                    onChange={handleChange}
                    className={`select select-bordered transition-colors duration-300 ${
                      mode === "dark" ? "bg-gray-700 text-white border-gray-600" : ""
                    }`}
                  >
                    <option value="less-than-week">Less than 1 week</option>
                    <option value="1-2-weeks">1-2 weeks</option>
                    <option value="1-month">1 month</option>
                    <option value="2-3-months">2-3 months</option>
                    <option value="3-plus-months">3+ months</option>
                  </select>
                </div>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Required Skills (comma separated)</span>
                </label>
                <input
                  type="text"
                  name="skills"
                  value={formData.skills}
                  onChange={handleChange}
                  placeholder="React, Node.js, MongoDB"
                  className={`input input-bordered transition-colors duration-300 ${
                    mode === "dark" ? "bg-gray-700 text-white border-gray-600" : ""
                  }`}
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Deadline</span>
                </label>
                <input
                  type="date"
                  name="deadline"
                  value={formData.deadline}
                  onChange={handleChange}
                  className={`input input-bordered transition-colors duration-300 ${
                    mode === "dark" ? "bg-gray-700 text-white border-gray-600" : ""
                  }`}
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="btn btn-primary btn-lg w-full mt-8"
                disabled={loading}
              >
                {loading ? <span className="loading loading-spinner"></span> : "Post Gig"}
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
