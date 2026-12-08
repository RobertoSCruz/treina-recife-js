import React, { createContext, useContext, useEffect, useState } from "react";
import authApi, { storageKey } from "../../service/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(() => sessionStorage.getItem(storageKey));
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;
        if (!token) {
            setUser(null);
            setError("");
            setLoading(false);
            return () => { active = false; };
        }
        setLoading(true);
        setError("");
        authApi.get("/api/auth/me", { headers: { Authorization: `Bearer ${token}` } })
            .then(({ data }) => { if (active) setUser(data); })
            .catch(err => {
                if (!active) return;
                setUser(null);
                if (err.response?.status === 401 || err.response?.status === 403) {
                    sessionStorage.removeItem(storageKey);
                    setToken(null);
                } else setError("Não foi possível verificar sua sessão. Tente novamente.");
            })
            .finally(() => { if (active) setLoading(false); });
        return () => { active = false; };
    }, [token]);

    const login = async (credentials) => {
        const { data } = await authApi.post("/api/auth/login", credentials);
        if (!data?.token || typeof data.token !== "string") throw new Error("Resposta de autenticação inválida.");
        sessionStorage.setItem(storageKey, data.token);
        setLoading(true);
        setToken(data.token);
    };
    const register = async (data) => authApi.post("/api/auth/register", data);
    const logout = () => { sessionStorage.removeItem(storageKey); setUser(null); setToken(null); };
    const updateProfile = async (data) => {
        const response = await authApi.put("/api/auth/me", data, { headers: { Authorization: `Bearer ${token}` } });
        setUser(response.data);
    };
    return <AuthContext.Provider value={{ user, token, loading, error, login, register, logout, updateProfile }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
