import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useProspect } from "../../hooks/useProspect";
import { adicionarProspect, atualizarProspect, deletarProspect } from "../../service/ProspectApi";

const campos = [
    ["nome", "Nome", "text"], ["email", "E-mail", "email"],
    ["telefone", "Telefone", "tel"], ["dataCadastro", "Data de Cadastro", "date"],
    ["status", "Status", "text"], ["dataNovoContato", "Data de Novo Contato", "date"],
    ["observacoes", "Observações", "textarea"]
];

const ProspectsEditor = ({ novo }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [prospect, setProspect, loading, loadError] = useProspect(novo ? undefined : id);
    const [draft, setDraft] = useState(prospect);
    const [editavel, setEditavel] = useState(Boolean(novo));
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => { setDraft(prospect); }, [prospect]);
    useEffect(() => { setEditavel(Boolean(novo)); setError(""); }, [id, novo]);

    const cancelar = () => {
        if (novo) navigate("/prospects");
        else { setDraft(prospect); setEditavel(false); setError(""); }
    };

    const salvar = async (event) => {
        event.preventDefault();
        if (!draft.nome || !draft.nome.trim()) { setError("Informe o nome."); return; }
        setSaving(true);
        setError("");
        try {
            const dados = { ...draft, nome: draft.nome.trim() };
            if (novo) {
                await adicionarProspect(dados);
                navigate("/prospects");
            } else {
                const resultado = await atualizarProspect(id, dados);
                setProspect({ ...dados, ...(resultado || {}) });
                setEditavel(false);
            }
        } catch (e) { setError("Não foi possível salvar o prospect. Tente novamente."); }
        finally { setSaving(false); }
    };

    const excluir = async () => {
        if (!window.confirm("Deseja excluir este prospect?")) return;
        setSaving(true);
        setError("");
        try { await deletarProspect(id); navigate("/prospects"); }
        catch (e) { setError("Não foi possível excluir o prospect. Tente novamente."); }
        finally { setSaving(false); }
    };

    return (
        <main className="main-content position-relative max-height-vh-100 h-100">
            <div className="container-fluid px-2 px-md-4">
                <div className="page-header min-height-100 border-radius-xl mt-4"><span className="mask bg-gradient-warning opacity-6" /></div>
                <div className="card card-body mx-3 mx-md-4 mt-n6">
                    <div><Link to="/prospects" className="btn bg-gradient-warning">Voltar</Link></div>
                    {loading && <p role="status">Carregando prospect...</p>}
                    {loadError && <p role="alert" className="text-danger">{loadError}</p>}
                    {error && <p role="alert" className="text-danger">{error}</p>}
                    {!loading && !loadError && <form onSubmit={salvar}>
                        {editavel ? <>
                            <button type="submit" className="btn bg-gradient-warning me-2" disabled={saving}>{saving ? "Salvando..." : "Salvar"}</button>
                            <button type="button" className="btn bg-gradient-warning" onClick={cancelar} disabled={saving}>Cancelar</button>
                        </> : <>
                            <button type="button" className="btn bg-gradient-warning me-2" onClick={() => setEditavel(true)} disabled={saving}>Editar</button>
                            <button type="button" className="btn bg-gradient-warning" onClick={excluir} disabled={saving}>{saving ? "Excluindo..." : "Excluir"}</button>
                        </>}
                        <div className="col-12 col-md-8">
                            {campos.map(([name, label, type]) => <div className="my-3" key={name}>
                                <label htmlFor={name} className="text-dark fw-bold">{label}</label>
                                {editavel ? <div className="input-group input-group-outline">
                                    {type === "textarea" ? <textarea id={name} className="form-control" value={draft[name] ?? ""} onChange={(e) => setDraft({ ...draft, [name]: e.target.value })} /> :
                                        <input id={name} type={type} className="form-control" required={name === "nome"} value={type === "date" ? (draft[name] || "").slice(0, 10) : (draft[name] ?? "")} onChange={(e) => setDraft({ ...draft, [name]: e.target.value })} />}
                                </div> : <p>{prospect[name] || "—"}</p>}
                            </div>)}
                        </div>
                    </form>}
                </div>
            </div>
        </main>
    );
};

export default ProspectsEditor;
