import React from "react";
import GestaoAcademica from "../../components/GestaoAcademica";

const campos = [
    { nome: "nome", rotulo: "Curso", obrigatorio: true },
    { nome: "professor", rotulo: "Professor", obrigatorio: true },
    { nome: "dias", rotulo: "Dias", lista: true },
    { nome: "status", rotulo: "Status" },
    { nome: "valor", rotulo: "Valor", tipo: "number" },
];
export default function Turmas() { return <GestaoAcademica titulo="Turmas" recurso="turma" campos={campos} />; }
