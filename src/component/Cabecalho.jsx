import { HeartPulse, Bell, UserRound } from 'lucide-react'

function Cabecalho() {
    return (
        <header className="cabecalho">
            <div className="marca">
                <div className="marca-icone">
                    <HeartPulse size={25} />
                </div>

                <div>
                    <h2>MedCare</h2>
                    <span>Clínica Médica</span>
                </div>
            </div>

            <div className="cabecalho-direita">
                <Bell size={21} />

                <div className="perfil">
                    <UserRound size={20} />
                    <span>Administrador</span>
                </div>
            </div>
        </header>
    )
}

export default Cabecalho