"use client"

import { useEffect, useRef } from "react"
import { io } from "socket.io-client"

export const useSocket = () => {
  const socketRef = useRef(null)

  useEffect(() => {
    // Create socket connection
    socketRef.current = io("https://gig-backend-akr6.onrender.com", {
      withCredentials: true,
    })

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect()
      }
    }
  }, [])

  return socketRef.current
}
