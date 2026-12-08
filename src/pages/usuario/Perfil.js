import React, { useState } from "react";
import { useAuth } from "./AuthContext";

const Perfil = () => {
    const { user, updateProfile } = useAuth();
    const [nome, setNome] = useState(user?.nome || "");
    const [email, setEmail] = useState(user?.email || "");
    const [message, setMessage] = useState("");
    const [busy, setBusy] = useState(false);
    const submit = async e => {
        e.preventDefault(); setBusy(true); setMessage("");
        try { await updateProfile({ nome, email }); setMessage("Perfil atualizado."); }
        catch (err) { setMessage(err.response?.data?.message || "Não foi possível atualizar o perfil."); }
        finally { setBusy(false); }
    };
    return <main className="main-content container-fluid py-4"><div className="card p-4">
        <h1>Perfil</h1><form onSubmit={submit}>
            <label htmlFor="perfil-nome">Nome</label><input id="perfil-nome" className="form-control border p-2 mb-3" required value={nome} onChange={e => setNome(e.target.value)} />
            <label htmlFor="perfil-email">E-mail</label><input id="perfil-email" type="email" className="form-control border p-2 mb-3" required value={email} onChange={e => setEmail(e.target.value)} />
            {message && <p role="status">{message}</p>}
            <button className="btn bg-gradient-warning" disabled={busy}>{busy ? "Salvando..." : "Salvar"}</button>
        </form>
    </div></main>;
};
export default Perfil;
