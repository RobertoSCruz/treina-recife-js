import React from "react";
import GestaoAcademica from "../../components/GestaoAcademica";

const campos = [
    { nome: "nome", rotulo: "Nome", obrigatorio: true },
    { nome: "email", rotulo: "E-mail", tipo: "email" },
    { nome: "telefone", rotulo: "Telefone" },
    { nome: "valor", rotulo: "Valor hora/aula", tipo: "number" },
];
export default function Professores() { return <GestaoAcademica titulo="Professores" recurso="professor" campos={campos} />; }
