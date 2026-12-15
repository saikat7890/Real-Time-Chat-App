import axios from "axios";
import { env } from "./env";
import { tokenStorage } from "./token-storage";

export const api = axios.create({ baseURL: env.VITE_SERVER_URL, timeout: 10_000 });

// An interceptor is code that executes automatically before a request or after a response.
api.interceptors.request.use((config) => {
  const token = tokenStorage.get();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(undefined, (error) => {
  if (axios.isAxiosError(error) && error.response?.status === 401) {
    // clear session and redirect
  }
  return Promise.reject(error);
});