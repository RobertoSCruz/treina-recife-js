import React from "react";
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import Turmas from "../pages/turmas/Turmas";
import Alunos from "../pages/alunos/Alunos";
import AlunosEditor from "../pages/alunos/AlunosEditor";
import Cursos from "../pages/cursos/Cursos";
import Professores from "../pages/professores/Professores";
import Dashboard from "../pages/Dashboard";
import Perfil from "../pages/usuario/Perfil";
import SignIn from "../pages/usuario/SignIn";
import SignUp from "../pages/usuario/SignUp";
import { AuthProvider, useAuth } from "../pages/usuario/AuthContext";
import Prospects from "../pages/prospects/Prospects";
import NavBar from "../components/NavBar";
import ProspectsEditor from "../pages/prospects/ProspectsEditor";

const Protected = () => {
    const { user, loading, error } = useAuth();
    const location = useLocation();
    if (loading) return <p>Verificando sessão...</p>;
    if (error) return <div role="alert">{error} <button type="button" onClick={() => window.location.reload()}>Tentar novamente</button></div>;
    if (!user) return <Navigate to="/sign-in" state={{ from: location }} replace />;
    return <><NavBar /><Outlet /></>;
};

const Rotas = () => (
    <BrowserRouter><AuthProvider><Routes>
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route element={<Protected />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/prospects" element={<Prospects />} />
            <Route path="/prospects/novo" element={<ProspectsEditor novo />} />
            <Route path="/prospects/:id" element={<ProspectsEditor />} />
            <Route path="/turmas" element={<Turmas />} />
            <Route path="/alunos" element={<Alunos />} />
            <Route path="/alunos/novo" element={<AlunosEditor novo />} />
            <Route path="/alunos/:id" element={<AlunosEditor />} />
            <Route path="/cursos" element={<Cursos />} />
            <Route path="/professores" element={<Professores />} />
            <Route path="/perfil" element={<Perfil />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
    </Routes></AuthProvider></BrowserRouter>
);
export default Rotas;
