import { configureStore } from '@reduxjs/toolkit'
import pastReducer from "./slice/pasteSlice.jsx"
export const store = configureStore({
  reducer: {
    paste:pastReducer
  },
})