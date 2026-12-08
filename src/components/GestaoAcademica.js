import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { gestaoAcademicaApi } from "../service/GestaoAcademicaApi";

const texto = (valor) => Array.isArray(valor) ? valor.map(texto).join(", ") : (valor && typeof valor === "object" ? valor.nome || "" : String(valor ?? ""));

export default function GestaoAcademica({ titulo, recurso, campos }) {
    const api = useMemo(() => gestaoAcademicaApi(recurso), [recurso]);
    const [itens, setItens] = useState([]);
    const [busca, setBusca] = useState("");
    const [form, setForm] = useState(null);
    const [editando, setEditando] = useState(null);
    const [carregando, setCarregando] = useState(true);
    const [ocupado, setOcupado] = useState(false);
    const [erro, setErro] = useState("");
    const [sucesso, setSucesso] = useState("");
    const [detalhes, setDetalhes] = useState(null);
    const [pagina, setPagina] = useState(0);
    const [totalPaginas, setTotalPaginas] = useState(null);
    const requisicao = useRef(0);

    const carregar = useCallback(async () => {
        const atual = ++requisicao.current;
        setCarregando(true);
        try {
            let resultado = await api.listar(pagina, 10);
            if (atual !== requisicao.current) return false;
            if (resultado.totalPages !== null && pagina > 0 && pagina >= resultado.totalPages) {
                setPagina(Math.max(0, resultado.totalPages - 1));
                return true;
            }
            setItens(resultado.itens); setTotalPaginas(resultado.totalPages); setErro("");
            return true;
        } catch (e) {
            if (atual === requisicao.current) { setItens([]); setErro("Não foi possível carregar os registros. Verifique a conexão e tente novamente."); }
            return false;
        } finally { if (atual === requisicao.current) setCarregando(false); }
    }, [api, pagina]);
    useEffect(() => {
        const controle = requisicao;
        carregar();
        return () => { controle.current++; };
    }, [carregar]);

    const abrir = (item) => {
        setEditando(item || null);
        setForm(Object.fromEntries(campos.map((campo) => [campo.nome, texto(item?.[campo.nome])])));
        setErro(""); setSucesso("");
    };
    const salvar = async (evento) => {
        evento.preventDefault();
        const dados = Object.fromEntries(campos.map((campo) => {
            const valor = form[campo.nome].trim();
            return [campo.nome, campo.lista ? valor.split(",").map((v) => v.trim()).filter(Boolean) : campo.tipo === "number" && valor !== "" ? Number(valor) : valor];
        }));
        setOcupado(true); setErro(""); setSucesso("");
        try {
            if (editando) await api.atualizar(editando.id, dados);
            else await api.criar(dados);
            setForm(null);
            if (await carregar()) setSucesso("Registro salvo com sucesso.");
            else setSucesso("Registro salvo, mas a lista não pôde ser atualizada.");
        } catch (e) { setErro("Não foi possível salvar o registro. Tente novamente."); }
        finally { setOcupado(false); }
    };
    const excluir = async (item) => {
        if (!window.confirm("Deseja realmente excluir este registro?")) return;
        setOcupado(true); setErro(""); setSucesso("");
        try {
            await api.excluir(item.id);
            if (editando?.id === item.id) setForm(null);
            if (await carregar()) setSucesso("Registro excluído com sucesso.");
            else setSucesso("Registro excluído, mas a lista não pôde ser atualizada.");
        } catch (e) { setErro("Não foi possível excluir o registro. Tente novamente."); }
        finally { setOcupado(false); }
    };
    const filtrados = itens.filter((item) => campos.some((campo) => texto(item[campo.nome]).toLocaleLowerCase().includes(busca.toLocaleLowerCase().trim())));

    return <main className="main-content position-relative max-height-vh-100 h-100 border-radius-lg">
        <div className="container-fluid py-4"><div className="card my-4">
            <div className="card-header p-0 position-relative mt-n4 mx-3 z-index-2"><div className="bg-gradient-warning shadow-primary border-radius-lg pt-4 pb-3"><h6 className="text-white ps-3">{titulo}</h6></div></div>
            <div className="card-body">
                <div className="d-flex gap-3 align-items-end mb-3 flex-wrap">
                    <div className="input-group input-group-outline flex-grow-1"><label className="visually-hidden" htmlFor={`${recurso}-busca`}>Buscar {titulo}</label><input id={`${recurso}-busca`} className="form-control" placeholder={`Buscar ${titulo}`} value={busca} onChange={(e) => setBusca(e.target.value)} /></div>
                    <button className="btn btn-warning mb-0" type="button" onClick={() => abrir(null)} disabled={ocupado}>Adicionar</button>
                </div>
                <p className="text-sm text-secondary">A busca filtra apenas os registros da página atual.</p>
                {erro && <div role="alert" className="alert alert-danger text-white">{erro} <button type="button" className="btn btn-sm btn-light mb-0" onClick={carregar}>Recarregar lista</button></div>}
                {sucesso && <div role="status" className="alert alert-success text-white">{sucesso}</div>}
                {form && <form onSubmit={salvar} className="mb-4">
                    <h6>{editando ? "Editar" : "Adicionar"} {recurso}</h6>
                    <div className="row">{campos.map((campo) => <div className="col-md-4 mb-3" key={campo.nome}>
                        <label htmlFor={`${recurso}-${campo.nome}`} className="form-label">{campo.rotulo}{campo.lista ? " (separados por vírgula)" : ""}</label>
                        <div className="input-group input-group-outline"><input id={`${recurso}-${campo.nome}`} className="form-control" type={campo.tipo || "text"} min={campo.tipo === "number" ? "0" : undefined} step={campo.tipo === "number" ? "any" : undefined} required={campo.obrigatorio} value={form[campo.nome]} onChange={(e) => setForm({ ...form, [campo.nome]: e.target.value })} /></div>
                    </div>)}</div>
                    <button type="submit" className="btn btn-warning me-2" disabled={ocupado}>Salvar</button><button type="button" className="btn btn-secondary" disabled={ocupado} onClick={() => setForm(null)}>Cancelar</button>
                </form>}
                {carregando ? <p role="status">Carregando...</p> : <div className="table-responsive"><table className="table align-items-center mb-0">
                    <thead><tr>{campos.map((campo) => <th key={campo.nome}>{campo.rotulo}</th>)}<th>Ações</th></tr></thead>
                    <tbody>{filtrados.map((item, index) => <React.Fragment key={item.id ?? index}><tr>
                        {campos.map((campo) => <td key={campo.nome}>{texto(item[campo.nome]) || "—"}</td>)}
                        <td>{recurso === "turma" && <button type="button" className="btn btn-sm btn-outline-secondary me-1" onClick={() => setDetalhes(detalhes === item.id ? null : item.id)}>Alunos</button>}
                        <button type="button" className="btn btn-sm btn-outline-secondary me-1" disabled={ocupado || item.id == null} onClick={() => abrir(item)}>Editar</button>
                        <button type="button" className="btn btn-sm btn-outline-danger" disabled={ocupado || item.id == null} onClick={() => excluir(item)}>Excluir</button></td>
                    </tr>{recurso === "turma" && detalhes !== null && detalhes === item.id && <tr><td colSpan={campos.length + 1}>Alunos: {texto(item.alunos) || "Nenhum aluno informado."}</td></tr>}</React.Fragment>)}</tbody>
                </table>{!erro && filtrados.length === 0 && <p className="mt-3">{busca ? "Nenhum resultado encontrado nesta página." : "Nenhum registro nesta página."}</p>}</div>}
                {totalPaginas !== null && totalPaginas > 0 && <nav aria-label="Paginação" className="d-flex align-items-center gap-2 mt-3">
                    <button type="button" className="btn btn-sm btn-outline-secondary mb-0" disabled={pagina === 0 || carregando || ocupado} onClick={() => { setDetalhes(null); setPagina(pagina - 1); }}>Anterior</button>
                    <span>Página {pagina + 1} de {totalPaginas}</span>
                    <button type="button" className="btn btn-sm btn-outline-secondary mb-0" disabled={pagina >= totalPaginas - 1 || carregando || ocupado} onClick={() => { setDetalhes(null); setPagina(pagina + 1); }}>Próxima</button>
                </nav>}
            </div>
        </div></div>
    </main>;
}
