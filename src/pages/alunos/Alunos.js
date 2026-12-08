import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { obterAlunos } from "../../service/AlunoApi";

const dataExibicao = (valor) => {
    if (!valor) return "—";
    const data = String(valor).slice(0, 10);
    const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(data);
    return partes ? `${partes[3]}/${partes[2]}/${partes[1]}` : data;
};

const Alunos = () => {
    const [alunos, setAlunos] = useState([]);
    const [busca, setBusca] = useState("");
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");
    const [tentativa, setTentativa] = useState(0);
    const [pagina, setPagina] = useState(0);
    const [totalPaginas, setTotalPaginas] = useState(null);
    const tamanhoPagina = 10;

    useEffect(() => {
        let ativo = true;
        setCarregando(true); setErro("");
        obterAlunos(pagina, tamanhoPagina).then((dados) => {
            if (!ativo) return;
            if (dados.totalPages !== null && pagina > 0 && pagina >= dados.totalPages) {
                setPagina(Math.max(0, dados.totalPages - 1));
                return;
            }
            setAlunos(dados.alunos);
            setTotalPaginas(dados.totalPages);
        }).catch(() => { if (ativo) setErro("Não foi possível carregar os alunos."); })
            .finally(() => { if (ativo) setCarregando(false); });
        return () => { ativo = false; };
    }, [pagina, tentativa]);

    const termo = busca.trim().toLocaleLowerCase();
    const filtrados = alunos.filter((aluno) => [aluno.nome, aluno.email, aluno.telefone, aluno.status]
        .some((valor) => String(valor ?? "").toLocaleLowerCase().includes(termo)));

    return <main className="main-content position-relative max-height-vh-100 h-100 border-radius-lg">
        <div className="container-fluid py-4"><div className="card my-4">
            <div className="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
                <div className="bg-gradient-warning shadow-primary border-radius-lg pt-4 pb-3"><h1 className="h6 text-white ps-3">Alunos</h1></div>
            </div>
            <div className="m-3">
                <label htmlFor="busca-alunos">Buscar alunos</label>
                <p className="text-sm mb-0">A busca filtra apenas os alunos da página atual.</p>
                <div className="input-group input-group-outline my-2"><input id="busca-alunos" className="form-control" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Nome, e-mail, telefone ou status" /></div>
                <Link to="/alunos/novo" className="btn btn-warning">Novo aluno</Link>
            </div>
            {carregando && <p className="mx-3" role="status">Carregando alunos...</p>}
            {erro && <div className="mx-3" role="alert"><p className="text-danger">{erro}</p><button className="btn btn-outline-warning" onClick={() => setTentativa((valor) => valor + 1)}>Tentar novamente</button></div>}
            {!carregando && !erro && (filtrados.length === 0 ? <p className="mx-3">{termo ? "Nenhum aluno encontrado nesta página para esta busca." : "Nenhum aluno nesta página."}</p> :
                <div className="table-responsive"><table className="table align-items-center mb-0">
                    <thead><tr>{["Nome", "Telefone", "Data de Cadastro", "Status", "Novo Contato", "Ações"].map((titulo) => <th key={titulo} className="text-uppercase text-secondary text-xxs font-weight-bolder">{titulo}</th>)}</tr></thead>
                    <tbody>{filtrados.map((aluno) => <tr key={aluno.id}>
                        <td><Link to={`/alunos/${aluno.id}`}>{aluno.nome}</Link><p className="text-xs mb-0">{aluno.email}</p></td>
                        <td>{aluno.telefone || "—"}</td><td>{dataExibicao(aluno.dataCadastro)}</td><td>{aluno.status || "—"}</td><td>{dataExibicao(aluno.dataNovoContato)}</td>
                        <td><Link to={`/alunos/${aluno.id}`}>Ver detalhes</Link></td>
                    </tr>)}</tbody>
                </table></div>)}
            {!carregando && !erro && totalPaginas !== null && totalPaginas > 0 && <nav className="m-3" aria-label="Paginação de alunos">
                <button type="button" className="btn btn-outline-warning me-2" disabled={pagina === 0} onClick={() => setPagina((valor) => valor - 1)}>Anterior</button>
                <span className="me-2">Página {pagina + 1} de {totalPaginas}</span>
                <button type="button" className="btn btn-outline-warning" disabled={pagina + 1 >= totalPaginas} onClick={() => setPagina((valor) => valor + 1)}>Próxima</button>
            </nav>}
        </div></div>
    </main>;
};

export default Alunos;
