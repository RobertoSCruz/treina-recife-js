import React from "react";
import GestaoAcademica from "../../components/GestaoAcademica";

const campos = [
    { nome: "nome", rotulo: "Nome", obrigatorio: true },
    { nome: "chtotal", rotulo: "Carga horária", tipo: "number", obrigatorio: true },
    { nome: "turno", rotulo: "Turno" },
    { nome: "dias", rotulo: "Dias", lista: true },
    { nome: "valor", rotulo: "Valor", tipo: "number" },
];
export default function Cursos() { return <GestaoAcademica titulo="Cursos" recurso="curso" campos={campos} />; }
