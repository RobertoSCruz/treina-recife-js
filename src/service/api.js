import axios from "axios";

export const storageKey = "treina.auth.token";
export const adicionarToken = config => {
    const token = sessionStorage.getItem(storageKey);
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
};

const api = axios.create({ baseURL: process.env.REACT_APP_API_URL || "http://localhost:8080/" });
api.interceptors.request.use(adicionarToken);
export default api;
