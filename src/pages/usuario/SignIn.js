import React, { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

const SignIn = () => {
    const { user, loading, login } = useAuth();
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from;
    const destination = from?.pathname ? `${from.pathname}${from.search || ""}${from.hash || ""}` : "/";
    if (user && !loading) return <Navigate to={destination} replace />;
    const submit = async event => {
        event.preventDefault(); setBusy(true); setError("");
        try { await login({ email, senha }); navigate(destination, { replace: true }); }
        catch (err) { setError(err.response?.data?.message || err.message || "Não foi possível entrar."); }
        finally { setBusy(false); }
    };
    return <main className="container py-5"><div className="card mx-auto p-4" style={{ maxWidth: 450 }}>
        <h1>Entrar</h1><form onSubmit={submit}>
            <label htmlFor="login-email">E-mail</label><input id="login-email" className="form-control border p-2 mb-3" type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} />
            <label htmlFor="login-senha">Senha</label><input id="login-senha" className="form-control border p-2 mb-3" type="password" autoComplete="current-password" required value={senha} onChange={e => setSenha(e.target.value)} />
            {error && <p role="alert">{error}</p>}
            <button className="btn bg-gradient-warning" disabled={busy}>{busy ? "Entrando..." : "Entrar"}</button>
        </form><p>Não possui conta? <Link to="/sign-up">Cadastre-se</Link></p>
    </div></main>;
};
export default SignIn;
