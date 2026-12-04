import { NavLink, useNavigate } from 'react-router-dom'
import {
    LayoutDashboard,
    Users,
    Stethoscope,
    LogOut,
    HeartPulse
} from 'lucide-react'

import { supabase } from '../supabase'

function MenuLateral() {
    const navegar = useNavigate()

    async function sair() {
        const { error } = await supabase.auth.signOut()

        if (error) {
            alert('Erro ao sair do sistema.')
        } else {
            navegar('/')
        }
    }

    return (
        <aside className="menu-lateral">
            <div className="menu-identificacao">
                MENU PRINCIPAL
            </div>

            <NavLink to="/dashboard">
                <LayoutDashboard size={20} />
                Dashboard
            </NavLink>

            <NavLink to="/pacientes">
                <Users size={20} />
                Pacientes
            </NavLink>

            <NavLink to="/medicos">
                <Stethoscope size={20} />
                Médicos
            </NavLink>

            <div className="menu-destaque">
                <HeartPulse size={25} />

                <div>
                    <strong>MedCare</strong>
                    <small>Cuidando de você</small>
                </div>
            </div>

            <button className="botao-sair" onClick={sair}>
                <LogOut size={19} />
                Sair do sistema
            </button>
        </aside>
    )
}

export default MenuLateral