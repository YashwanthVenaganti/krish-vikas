import axios from "axios";

const BASE_URL = "https://d32neyt9p9wyaf.cloudfront.net/api/v3";

const api = axios.create({ baseURL: BASE_URL });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const sendOtp = (mobile) =>
  api.post("/otp-send", { mobile });

export const loginCheck = (mobile) =>
  api.post("/login", { mobile });

export const registerUser = (formData) =>
  api.post("/register", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

// Use user_id from stored user since post-details has CORS issue
export const fetchPostDetails = (user_id) =>
  api.get(`/post-details?user_id=${user_id}`);

export default api;