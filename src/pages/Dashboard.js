import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../service/api";

const sections = [
    { name: "Prospects", path: "/prospects", endpoint: "/api/prospect" },
    { name: "Alunos", path: "/alunos", endpoint: "/api/aluno" },
    { name: "Cursos", path: "/cursos", endpoint: "/api/curso" },
    { name: "Turmas", path: "/turmas", endpoint: "/api/turma" },
    { name: "Professores", path: "/professores", endpoint: "/api/professor" },
];

const Dashboard = () => {
    const [counts, setCounts] = useState(null);
    useEffect(() => {
        let active = true;
        Promise.allSettled(sections.map(({ endpoint }) => api.get(endpoint, { params: { page: 0, size: 1 } })))
            .then(results => {
                if (!active) return;
                setCounts(results.map(result => {
                    if (result.status !== "fulfilled") return null;
                    const data = result.value.data;
                    if (typeof data?.totalElements === "number") return data.totalElements;
                    // A plain array may be paginated by the server, so its length is not necessarily a total.
                    return null;
                }));
            });
        return () => { active = false; };
    }, []);
    return (
        <main className="main-content position-relative border-radius-lg">
            <div className="container-fluid py-4">
                <h1 className="h3">Painel</h1>
                <p>Selecione uma área para gerenciar seus registros.</p>
                <div className="row">
                    {sections.map((section, index) => (
                        <div className="col-md-4 mb-3" key={section.path}>
                            <Link className="card h-100 text-decoration-none" to={section.path}>
                                <div className="card-body">
                                    <h2 className="h5">{section.name}</h2>
                                    <p className="mb-0">{counts === null ? "Carregando…" : counts[index] === null ? "Total indisponível" : `${counts[index]} registros`}</p>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
};

export default Dashboard;
