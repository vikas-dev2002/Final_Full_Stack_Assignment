import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  mode: localStorage.getItem("theme-mode") || "light",
}

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === "light" ? "dark" : "light"
      localStorage.setItem("theme-mode", state.mode)
      document.documentElement.setAttribute("data-theme", state.mode)
    },
    setTheme: (state, action) => {
      state.mode = action.payload
      localStorage.setItem("theme-mode", action.payload)
      document.documentElement.setAttribute("data-theme", action.payload)
    },
  },
})

export const { toggleTheme, setTheme } = themeSlice.actions
export default themeSlice.reducer
