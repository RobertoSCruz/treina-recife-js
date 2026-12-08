import api from "./api";

export const adicionarAluno = async (aluno) => (await api.post("/api/aluno", aluno)).data;
export const obterAlunos = async (page = 0, size = 10) => {
    const { data } = await api.get("/api/aluno", { params: { page, size } });
    if (Array.isArray(data)) return { alunos: data, totalPages: null };
    if (Array.isArray(data?.content) && Number.isInteger(data.totalPages) && data.totalPages >= 0) {
        return { alunos: data.content, totalPages: data.totalPages };
    }
    throw new Error("Resposta inválida ao carregar alunos.");
};
export const obterAlunoPeloId = async (id) => (await api.get(`/api/aluno/${encodeURIComponent(id)}`)).data;
export const atualizarAluno = async (id, aluno) => (await api.put(`/api/aluno/${encodeURIComponent(id)}`, aluno)).data;
export const deletarAluno = async (id) => { await api.delete(`/api/aluno/${encodeURIComponent(id)}`); };
