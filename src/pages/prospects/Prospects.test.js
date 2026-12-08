import React from "react";
import { createRoot } from "react-dom/client";
import { act } from "react-dom/test-utils";
import { MemoryRouter } from "react-router-dom";
import Prospects from "./Prospects";
import { obterProspects } from "../../service/ProspectApi";

jest.mock("../../service/ProspectApi", () => ({ obterProspects: jest.fn() }));

describe("listagem de prospects", () => {
    let container;
    let root;
    beforeEach(() => {
        global.IS_REACT_ACT_ENVIRONMENT = true;
        container = document.createElement("div");
        document.body.appendChild(container);
        root = createRoot(container);
        obterProspects.mockReset();
    });
    afterEach(() => {
        act(() => root.unmount());
        container.remove();
    });
    const render = async () => {
        await act(async () => { root.render(<MemoryRouter><Prospects /></MemoryRouter>); });
    };

    it("solicita páginas ao servidor e limita a navegação", async () => {
        obterProspects.mockResolvedValueOnce({ content: [{ id: 1, nome: "Ana" }], totalPages: 2 })
            .mockResolvedValueOnce({ content: [{ id: 2, nome: "Bia" }], totalPages: 2 });
        await render();
        expect(obterProspects).toHaveBeenCalledWith(0, 10);
        expect(container.textContent).toContain("Página 1 de 2");
        expect(container.textContent).toContain("apenas aos prospects da página atual");
        const buttons = container.querySelectorAll("nav button");
        expect(buttons[0].disabled).toBe(true);
        await act(async () => { buttons[1].click(); });
        expect(obterProspects).toHaveBeenCalledWith(1, 10);
        expect(container.textContent).toContain("Bia");
        expect(container.querySelectorAll("nav button")[1].disabled).toBe(true);
    });

    it("aceita resposta em array sem mostrar paginação", async () => {
        obterProspects.mockResolvedValue([{ id: 1, nome: "Ana" }]);
        await render();
        expect(container.textContent).toContain("Ana");
        expect(container.querySelector("nav")).toBeNull();
    });
});
