const API_BASE_URL = "https://word-api-pied.vercel.app";

import axios, { type AxiosInstance } from "axios";

const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
});

export default api;
