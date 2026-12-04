import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import { supabase } from './supabase'

import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Pacientes from './pages/Pacientes'
import Medicos from './pages/Medicos'

import RotaProtegida from './component/RotaProtegida'

import './App.css'

function App() {
    const [sessao, setSessao] = useState(null)
    const [carregando, setCarregando] = useState(true)

    useEffect(() => {
        supabase.auth.getSession().then(({ data }) => {
            setSessao(data.session)
            setCarregando(false)
        })

        const {
            data: { subscription }
        } = supabase.auth.onAuthStateChange((_evento, session) => {
            setSessao(session)
            setCarregando(false)
        })

        return () => subscription.unsubscribe()
    }, [])

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />

                <Route element={
                    <RotaProtegida
                        sessao={sessao}
                        carregando={carregando}
                    />
                }>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/pacientes" element={<Pacientes />} />
                    <Route path="/medicos" element={<Medicos />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default App