import { configureStore } from "@reduxjs/toolkit";
import authReducers from "./slices/auth.slice";
import todoReducers from "./slices/todo.slice";
import popupReducers from "./slices/popup.slice";

export const store = configureStore({
  reducer: {
    auth: authReducers,
    todo: todoReducers,
    popup: popupReducers,
  }
})