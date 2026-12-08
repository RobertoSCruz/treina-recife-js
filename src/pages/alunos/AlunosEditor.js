import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useAluno } from "../../hooks/useAluno";
import { adicionarAluno, atualizarAluno, deletarAluno } from "../../service/AlunoApi";

const campos = [
    ["nome", "Nome", "text"], ["email", "E-mail", "email"],
    ["telefone", "Telefone", "tel"], ["dataCadastro", "Data de Cadastro", "date"],
    ["status", "Status", "text"], ["dataNovoContato", "Data de Novo Contato", "date"],
    ["observacoes", "Observações", "textarea"]
];

const AlunosEditor = ({ novo }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [aluno, setAluno, carregando, erroCarregamento] = useAluno(novo ? undefined : id);
    const [rascunho, setRascunho] = useState(aluno);
    const [editavel, setEditavel] = useState(Boolean(novo));
    const [ocupado, setOcupado] = useState(false);
    const [erro, setErro] = useState("");

    useEffect(() => { setRascunho(aluno); }, [aluno]);
    useEffect(() => { setEditavel(Boolean(novo)); setErro(""); }, [id, novo]);

    const cancelar = () => {
        if (novo) { navigate("/alunos"); return; }
        setRascunho(aluno);
        setErro("");
        setEditavel(false);
    };
    const salvar = async (event) => {
        event.preventDefault();
        if (ocupado) return;
        if (!rascunho.nome?.trim()) { setErro("Informe o nome do aluno."); return; }
        if (rascunho.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rascunho.email.trim())) {
            setErro("Informe um e-mail válido."); return;
        }
        setOcupado(true); setErro("");
        const dados = { ...rascunho, nome: rascunho.nome.trim(), email: (rascunho.email || "").trim() };
        try {
            if (novo) {
                await adicionarAluno(dados);
                navigate("/alunos");
            } else {
                const resultado = await atualizarAluno(id, dados);
                setAluno(resultado && typeof resultado === "object" ? { ...dados, ...resultado } : dados);
                setEditavel(false);
            }
        } catch { setErro("Não foi possível salvar o aluno. Tente novamente."); }
        finally { setOcupado(false); }
    };
    const excluir = async () => {
        if (ocupado || !window.confirm("Deseja excluir este aluno?")) return;
        setOcupado(true); setErro("");
        try { await deletarAluno(id); navigate("/alunos"); }
        catch { setErro("Não foi possível excluir o aluno. Tente novamente."); }
        finally { setOcupado(false); }
    };

    return (
        <main className="main-content position-relative max-height-vh-100 h-100">
            <div className="container-fluid px-2 px-md-4">
                <div className="page-header min-height-100 border-radius-xl mt-4"><span className="mask bg-gradient-warning opacity-6" /></div>
                <div className="card card-body mx-3 mx-md-4 mt-n6">
                    <h1 className="h4">{novo ? "Novo aluno" : "Aluno"}</h1>
                    <Link to="/alunos">Voltar para alunos</Link>
                    {carregando && <p role="status">Carregando aluno...</p>}
                    {erroCarregamento && <p role="alert" className="text-danger">{erroCarregamento}</p>}
                    {erro && <p role="alert" className="text-danger">{erro}</p>}
                    {!carregando && !erroCarregamento && <form onSubmit={salvar} noValidate>
                        {campos.map(([campo, rotulo, tipo]) => {
                            const valor = rascunho[campo] ?? "";
                            const valorCampo = tipo === "date" ? String(valor).slice(0, 10) : valor;
                            return <div className="my-3" key={campo}>
                                <label htmlFor={`aluno-${campo}`} className="form-label">{rotulo}</label>
                                {editavel ? <div className="input-group input-group-outline">
                                    {tipo === "textarea" ? <textarea id={`aluno-${campo}`} className="form-control" value={valorCampo} onChange={(e) => setRascunho({ ...rascunho, [campo]: e.target.value })} /> :
                                        <input id={`aluno-${campo}`} type={tipo} className="form-control" value={valorCampo} onChange={(e) => setRascunho({ ...rascunho, [campo]: e.target.value })} />}
                                </div> : <p>{valorCampo || "—"}</p>}
                            </div>;
                        })}
                        {editavel ? <>
                            <button type="submit" className="btn bg-gradient-warning me-2" disabled={ocupado}>{ocupado ? "Salvando..." : "Salvar"}</button>
                            <button type="button" className="btn btn-outline-secondary" onClick={cancelar} disabled={ocupado}>Cancelar</button>
                        </> : <>
                            <button type="button" className="btn bg-gradient-warning me-2" onClick={() => setEditavel(true)} disabled={ocupado}>Editar</button>
                            <button type="button" className="btn btn-outline-danger" onClick={excluir} disabled={ocupado}>Excluir</button>
                        </>}
                    </form>}
                </div>
            </div>
        </main>
    );
};

export default AlunosEditor;
