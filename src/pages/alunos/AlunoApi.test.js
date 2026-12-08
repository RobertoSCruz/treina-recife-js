import api from "../../service/api";
import { obterAlunos } from "../../service/AlunoApi";

jest.mock("../../service/api", () => ({ get: jest.fn() }));

afterEach(() => jest.clearAllMocks());

test("envia página e tamanho e preserva metadados", async () => {
    api.get.mockResolvedValue({ data: { content: [{ id: 1 }], totalPages: 3 } });
    await expect(obterAlunos(1, 10)).resolves.toEqual({ alunos: [{ id: 1 }], totalPages: 3 });
    expect(api.get).toHaveBeenCalledWith("/api/aluno", { params: { page: 1, size: 10 } });
});

test("aceita array sem paginação", async () => {
    api.get.mockResolvedValue({ data: [{ id: 2 }] });
    await expect(obterAlunos()).resolves.toEqual({ alunos: [{ id: 2 }], totalPages: null });
});

test("rejeita resposta paginada sem metadados válidos", async () => {
    api.get.mockResolvedValue({ data: { content: [], totalPages: -1 } });
    await expect(obterAlunos()).rejects.toThrow("Resposta inválida");
});
