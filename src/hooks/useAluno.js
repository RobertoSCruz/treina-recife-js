import { useEffect, useState } from "react";
import { obterAlunoPeloId } from "../service/AlunoApi";

export const alunoInicial = {
    nome: "", email: "", telefone: "", dataCadastro: "", status: "",
    dataNovoContato: "", observacoes: ""
};

export const useAluno = (id) => {
    const [aluno, setAluno] = useState(alunoInicial);
    const [carregando, setCarregando] = useState(Boolean(id));
    const [erro, setErro] = useState("");

    useEffect(() => {
        let ativo = true;
        setAluno(alunoInicial);
        setErro("");
        setCarregando(Boolean(id));
        if (id) {
            obterAlunoPeloId(id).then((dados) => {
                if (ativo) setAluno({ ...alunoInicial, ...dados });
            }).catch(() => {
                if (ativo) setErro("Não foi possível carregar o aluno.");
            }).finally(() => {
                if (ativo) setCarregando(false);
            });
        }
        return () => { ativo = false; };
    }, [id]);

    return [aluno, setAluno, carregando, erro];
};
