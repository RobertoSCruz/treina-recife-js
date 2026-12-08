import api from "./api";

export const gestaoAcademicaApi = (recurso) => ({
    listar: async (page = 0, size = 10) => {
        const { data } = await api.get(`/api/${recurso}`, { params: { page, size } });
        if (Array.isArray(data)) return { itens: data, totalPages: null };
        if (Array.isArray(data?.content) && Number.isInteger(data.totalPages) && data.totalPages >= 0) {
            return { itens: data.content, totalPages: data.totalPages };
        }
        throw new Error("Resposta inválida da API.");
    },
    criar: async (dados) => api.post(`/api/${recurso}`, dados),
    atualizar: async (id, dados) => api.put(`/api/${recurso}/${encodeURIComponent(id)}`, dados),
    excluir: async (id) => api.delete(`/api/${recurso}/${encodeURIComponent(id)}`),
});
