import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

const SignUp = () => {
    const { register } = useAuth();
    const [form, setForm] = useState({ nome: "", email: "", senha: "" });
    const [confirmacao, setConfirmacao] = useState("");
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);
    const navigate = useNavigate();
    const change = e => setForm({ ...form, [e.target.name]: e.target.value });
    const submit = async e => {
        e.preventDefault();
        if (form.senha !== confirmacao) { setError("As senhas não coincidem."); return; }
        setBusy(true); setError("");
        try { await register(form); navigate("/sign-in", { replace: true }); }
        catch (err) { setError(err.response?.data?.message || "Não foi possível cadastrar."); }
        finally { setBusy(false); }
    };
    return <main className="container py-5"><div className="card mx-auto p-4" style={{ maxWidth: 450 }}>
        <h1>Cadastro</h1><form onSubmit={submit}>
            <label htmlFor="nome">Nome</label><input id="nome" name="nome" className="form-control border p-2 mb-3" required value={form.nome} onChange={change} />
            <label htmlFor="email">E-mail</label><input id="email" name="email" type="email" autoComplete="email" className="form-control border p-2 mb-3" required value={form.email} onChange={change} />
            <label htmlFor="senha">Senha</label><input id="senha" name="senha" type="password" autoComplete="new-password" className="form-control border p-2 mb-3" required value={form.senha} onChange={change} />
            <label htmlFor="confirmacao">Confirme a senha</label><input id="confirmacao" type="password" autoComplete="new-password" className="form-control border p-2 mb-3" required value={confirmacao} onChange={e => setConfirmacao(e.target.value)} />
            {error && <p role="alert">{error}</p>}
            <button className="btn bg-gradient-warning" disabled={busy}>{busy ? "Cadastrando..." : "Cadastrar"}</button>
        </form><p>Já possui conta? <Link to="/sign-in">Entrar</Link></p>
    </div></main>;
};
export default SignUp;
