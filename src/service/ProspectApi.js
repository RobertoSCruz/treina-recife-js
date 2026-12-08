import api from "./api";

const endpoint = "/api/prospect";

export const adicionarProspect = async (prospect) => (await api.post(endpoint, prospect)).data;
export const obterProspects = async (page = 0, size = 10) =>
    (await api.get(endpoint, { params: { page, size } })).data;
export const obterProspectPeloId = async (id) => (await api.get(`${endpoint}/${encodeURIComponent(id)}`)).data;
export const atualizarProspect = async (id, prospect) => (await api.put(`${endpoint}/${encodeURIComponent(id)}`, prospect)).data;
export const deletarProspect = async (id) => api.delete(`${endpoint}/${encodeURIComponent(id)}`);
