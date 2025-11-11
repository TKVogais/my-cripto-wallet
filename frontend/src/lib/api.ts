// src/lib/api.ts
import axios, { AxiosInstance, AxiosRequestHeaders, AxiosError, AxiosResponse } from "axios";


const baseURL = process.env.NEXT_PUBLIC_BASE_URL_API ?? "http://localhost:4000"
// Cria a instância do Axios
const api: AxiosInstance = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000, // 10 segundos
});

// Interceptor de requisição
api.interceptors.request.use(
  (config) => {
    // Garante que headers nunca sejam undefined
    config.headers = config.headers ?? {} as AxiosRequestHeaders;

    // 🔹 Captura token do localStorage
    const token = localStorage.getItem("authToken");

    // Adiciona token no header Authorization
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }

    return config;
  },
  (error: AxiosError) => Promise.reject(error)
);

// Interceptor de resposta
api.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      console.warn("Não autorizado - token inválido ou expirado");
    }
    return Promise.reject(error);
  }
);

export default api;
