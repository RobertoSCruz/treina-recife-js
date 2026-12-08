import { useEffect, useState } from "react";
import { obterProspectPeloId } from "../service/ProspectApi";

export const initialState = {
    nome: "", email: "", telefone: "", dataCadastro: "", status: "",
    dataNovoContato: "", observacoes: ""
};

export const useProspect = (id) => {
    const [prospect, setProspect] = useState(initialState);
    const [loading, setLoading] = useState(Boolean(id));
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;
        setProspect(initialState);
        setError("");
        setLoading(Boolean(id));
        if (id) {
            obterProspectPeloId(id).then((data) => {
                if (active) setProspect({ ...initialState, ...data });
            }).catch(() => {
                if (active) setError("Não foi possível carregar o prospect.");
            }).finally(() => {
                if (active) setLoading(false);
            });
        }
        return () => { active = false; };
    }, [id]);

    return [prospect, setProspect, loading, error];
};
