"use client"

import { Link } from "react-router-dom"
import { useSelector } from "react-redux"
import { motion } from "framer-motion"

export default function Home() {
  const { user } = useSelector((state) => state.auth)
  const { mode } = useSelector((state) => state.theme)

  const features = [
    { title: "Post Gigs", description: "Create and manage your freelance projects", icon: "📝" },
    { title: "Find Talent", description: "Browse and hire skilled freelancers", icon: "👥" },
    { title: "Secure Payments", description: "Trust and transparency in every transaction", icon: "🔒" },
  ]

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        mode === "dark" ? "bg-gray-900" : "bg-gradient-to-br from-blue-50 via-white to-indigo-50"
      }`}
    >
      {/* Hero Section */}
      <section
        className={`hero min-h-screen transition-colors duration-300 ${
          mode === "dark"
            ? "bg-gradient-to-r from-gray-800 to-gray-900"
            : "bg-gradient-to-r from-primary/10 to-secondary/10"
        }`}
      >
        <div className="hero-content text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <motion.h1
              className={`text-6xl font-bold mb-6 transition-colors duration-300 ${
                mode === "dark" ? "text-white" : "text-gray-900"
              }`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              Welcome to GigFlow
            </motion.h1>
            <motion.p
              className={`text-xl mb-8 transition-colors duration-300 ${
                mode === "dark" ? "text-gray-300" : "text-gray-600"
              }`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Connect with talented freelancers or find your next project. Build amazing things together.
            </motion.p>

            {user ? (
              <motion.div
                className="flex gap-4 justify-center flex-wrap"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link to="/dashboard" className="btn btn-primary btn-lg">
                    Go to Dashboard
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link to="/gigs" className="btn btn-outline btn-lg">
                    Browse Gigs
                  </Link>
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                className="flex gap-4 justify-center flex-wrap"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link to="/register" className="btn btn-primary btn-lg">
                    Get Started
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link to="/login" className="btn btn-outline btn-lg">
                    Login
                  </Link>
                </motion.div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className={`py-20 px-4 transition-colors duration-300 ${mode === "dark" ? "bg-gray-800" : ""}`}>
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className={`text-4xl font-bold text-center mb-16 transition-colors duration-300 ${
              mode === "dark" ? "text-white" : "text-gray-900"
            }`}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            Why Choose GigFlow?
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -10 }}
                transition={{ delay: idx * 0.2 }}
                className={`card shadow-lg hover:shadow-xl transition-all duration-300 ${
                  mode === "dark" ? "bg-gray-700 text-white" : "bg-white"
                }`}
              >
                <div className="card-body text-center">
                  <div className="text-5xl mb-4">{feature.icon}</div>
                  <h3 className="card-title justify-center text-2xl">{feature.title}</h3>
                  <p className={mode === "dark" ? "text-gray-300" : "text-gray-600"}>{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
