import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "http://localhost:5004/api/v1",
  withCredentials: true
})