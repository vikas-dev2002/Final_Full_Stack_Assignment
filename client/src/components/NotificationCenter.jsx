"use client"

import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useSocket } from "../hooks/useSocket"
import { addNotification, removeNotification } from "../redux/notificationSlice"
import { motion, AnimatePresence } from "framer-motion"

export default function NotificationCenter() {
  const dispatch = useDispatch()
  const { notifications } = useSelector((state) => state.notifications)
  const { user } = useSelector((state) => state.auth)
  const socket = useSocket()

  useEffect(() => {
    if (!socket || !user) return

    // Join user's notification room
    socket.emit("join_user", user.id)

    // Listen for hiring notifications
    socket.on("hired_notification", (data) => {
      dispatch(
        addNotification({
          type: "success",
          message: `You have been hired for "${data.gigTitle}"!`,
          gigId: data.gigId,
        }),
      )
    })

    // Listen for bid notifications
    socket.on("new_bid_notification", (data) => {
      dispatch(
        addNotification({
          type: "info",
          message: `${data.freelancerName} submitted a bid for your gig!`,
          gigId: data.gigId,
        }),
      )
    })

    return () => {
      socket.off("hired_notification")
      socket.off("new_bid_notification")
    }
  }, [socket, user, dispatch])

  return (
    <div className="fixed top-24 right-4 z-50 max-w-md w-full space-y-2">
      <AnimatePresence>
        {notifications.map((notification) => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, x: 400 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 400 }}
            transition={{ duration: 0.3 }}
            className={`alert ${notification.type === "success" ? "alert-success" : "alert-info"} shadow-lg`}
          >
            <span>{notification.message}</span>
            <button onClick={() => dispatch(removeNotification(notification.id))} className="btn btn-sm btn-ghost">
              ✕
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
