import { useEffect, useState } from 'react'
import {
    Users,
    Stethoscope,
    CalendarCheck,
    HeartPulse
} from 'lucide-react'

import PaginaLayout from '../component/PaginaLayout'
import CartaoIndicador from '../component/CartaoIndicador'
import { supabase } from '../supabase'

function Dashboard() {
    const [pacientes, setPacientes] = useState(0)
    const [medicos, setMedicos] = useState(0)

    useEffect(() => {
        buscarTotais()
    }, [])

    async function buscarTotais() {
        const { count: totalPacientes, error: erroPacientes } =
            await supabase
                .from('pacientes')
                .select('*', { count: 'exact', head: true })

        const { count: totalMedicos, error: erroMedicos } =
            await supabase
                .from('medicos')
                .select('*', { count: 'exact', head: true })

        if (!erroPacientes) {
            setPacientes(totalPacientes || 0)
        }

        if (!erroMedicos) {
            setMedicos(totalMedicos || 0)
        }
    }

    return (
        <PaginaLayout>
            <div className="boas-vindas">
                <div>
                    <h1>Olá, seja bem-vindo!</h1>
                    <p>Aqui está o resumo da sua clínica.</p>
                </div>

                <span className="data-atual">
                    Painel administrativo
                </span>
            </div>

            <div className="grade-indicadores">
                <CartaoIndicador
                    titulo="Total de pacientes"
                    valor={pacientes}
                    icone={<Users size={24} />}
                    cor="verde"
                />

                <CartaoIndicador
                    titulo="Médicos cadastrados"
                    valor={medicos}
                    icone={<Stethoscope size={24} />}
                    cor="azul"
                />

                <CartaoIndicador
                    titulo="Consultas realizadas"
                    valor="0"
                    icone={<CalendarCheck size={24} />}
                    cor="lilas"
                />

                <CartaoIndicador
                    titulo="Atendimentos"
                    valor="0"
                    icone={<HeartPulse size={24} />}
                    cor="rosa"
                />
            </div>

            <div className="painel-dashboard">
                <div className="painel-titulo">
                    <HeartPulse size={23} />
                    <h2>Bem-vindo ao MedCare</h2>
                </div>

                <p>
                    Gerencie os pacientes e médicos da clínica
                    em um único lugar.
                </p>

                <div className="informacao-item">
                    <Users size={21} />
                    <span>Cadastre e consulte os pacientes.</span>
                </div>

                <div className="informacao-item">
                    <Stethoscope size={21} />
                    <span>Organize os médicos da clínica.</span>
                </div>

                <div className="informacao-item">
                    <CalendarCheck size={21} />
                    <span>Acompanhe os indicadores do sistema.</span>
                </div>
            </div>
        </PaginaLayout>
    )
}

export default Dashboard