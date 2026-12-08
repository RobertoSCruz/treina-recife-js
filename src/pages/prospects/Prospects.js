import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { obterProspects } from "../../service/ProspectApi";

const Prospects = () => {
    const [prospects, setProspects] = useState([]);
    const [busca, setBusca] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(null);

    useEffect(() => {
        let active = true;
        setLoading(true);
        setError("");
        obterProspects(page, 10).then((data) => {
            if (active) {
                setProspects(Array.isArray(data) ? data : (data?.content || []));
                setTotalPages(!Array.isArray(data) && Number.isInteger(data?.totalPages) ? data.totalPages : null);
            }
        }).catch(() => {
            if (active) setError("Não foi possível carregar os prospects.");
        }).finally(() => { if (active) setLoading(false); });
        return () => { active = false; };
    }, [page]);

    const filtrados = prospects.filter((prospect) =>
        [prospect.nome, prospect.email, prospect.telefone, prospect.status]
            .some((valor) => String(valor || "").toLocaleLowerCase().includes(busca.toLocaleLowerCase().trim()))
    );

    return <main className="main-content position-relative max-height-vh-100 h-100 border-radius-lg">
        <div className="container-fluid py-4"><div className="card my-4">
            <div className="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
                <div className="bg-gradient-warning shadow-primary border-radius-lg pt-4 pb-3"><h6 className="text-white ps-3">Prospects</h6></div>
            </div>
            <div className="d-flex align-items-center gap-3 mx-4 mt-4">
                <label htmlFor="busca-prospect" className="visually-hidden">Filtrar prospects da página atual</label>
                <input id="busca-prospect" className="form-control border px-2" placeholder="Filtrar página atual" value={busca} onChange={(e) => setBusca(e.target.value)} />
                <Link to="/prospects/novo" className="btn btn-warning mb-0">Novo</Link>
            </div>
            <p className="mx-4 mt-2 text-sm">O filtro é aplicado apenas aos prospects da página atual.</p>
            {loading && <p className="m-4" role="status">Carregando prospects...</p>}
            {error && <p className="m-4 text-danger" role="alert">{error}</p>}
            {!loading && !error && <div className="card-body px-0 pb-2"><div className="table-responsive p-0">
                {filtrados.length === 0 ? <p className="mx-4">Nenhum prospect encontrado.</p> : <table className="table align-items-center mb-0">
                    <thead><tr>{["Nome", "Telefone", "Data de Cadastro", "Status", "Novo Contato", ""].map((titulo, index) => <th key={index} className="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7">{titulo}</th>)}</tr></thead>
                    <tbody>{filtrados.map((prospect) => <tr key={prospect.id}>
                        <td><Link to={`/prospects/${prospect.id}`} className="text-secondary"><strong>{prospect.nome}</strong></Link><p className="text-xs mb-0">{prospect.email}</p></td>
                        <td>{prospect.telefone}</td><td>{prospect.dataCadastro || "—"}</td><td>{prospect.status}</td><td>{prospect.dataNovoContato || "—"}</td>
                        <td><Link to={`/prospects/${prospect.id}`}>Detalhes</Link></td>
                    </tr>)}</tbody>
                </table>}
            </div></div>}
            {totalPages !== null && !error && <nav className="mx-4 my-3" aria-label="Paginação de prospects">
                <button type="button" className="btn btn-warning me-2 mb-0" disabled={loading || page === 0} onClick={() => setPage((atual) => atual - 1)}>Anterior</button>
                <span className="me-2">Página {totalPages === 0 ? 0 : page + 1} de {totalPages}</span>
                <button type="button" className="btn btn-warning mb-0" disabled={loading || page + 1 >= totalPages} onClick={() => setPage((atual) => atual + 1)}>Próxima</button>
            </nav>}
        </div></div>
    </main>;
};

export default Prospects;
