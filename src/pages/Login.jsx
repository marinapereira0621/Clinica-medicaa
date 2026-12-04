import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { HeartPulse, LockKeyhole, Activity } from 'lucide-react'

import CampoTexto from '../component/CampoTexto'
import Botao from '../component/Botao'
import { supabase } from '../supabase'

function Login() {
    const navegar = useNavigate()

    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [mensagem, setMensagem] = useState('')
    const [carregando, setCarregando] = useState(false)

    async function entrar(e) {
        e.preventDefault()
        setMensagem('')

        if (!email || !senha) {
            setMensagem('Preencha todos os campos!')
            return
        }

        setCarregando(true)

        const { error } = await supabase.auth.signInWithPassword({
            email: email,
            password: senha
        })

        setCarregando(false)

        if (error) {
            setMensagem('E-mail ou senha incorretos!')
        } else {
            navegar('/dashboard')
        }
    }

    return (
        <div className="pagina-login">
            <div className="login-lateral">
                <div className="login-logo">
                    <HeartPulse size={38} />
                </div>

                <h1>MedCare</h1>

                <p>
                    Tecnologia e cuidado para uma
                    saúde melhor.
                </p>

                <div className="login-ilustracao">
                    <Activity size={115} strokeWidth={1.2} />
                </div>

                <span>CLÍNICA MÉDICA</span>
            </div>

            <div className="login-area">
                <form className="cartao-login" onSubmit={entrar}>
                    <div className="login-icone">
                        <LockKeyhole size={25} />
                    </div>

                    <span className="login-etiqueta">
                        ÁREA RESTRITA
                    </span>

                    <h2>Bem-vindo!</h2>

                    <p>
                        Entre com seus dados para acessar
                        o sistema da clínica.
                    </p>

                    <CampoTexto
                        label="E-mail"
                        tipo="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="seuemail@exemplo.com"
                    />

                    <CampoTexto
                        label="Senha"
                        tipo="password"
                        value={senha}
                        onChange={e => setSenha(e.target.value)}
                        placeholder="Digite sua senha"
                    />

                    {mensagem && (
                        <p className="mensagem-erro">{mensagem}</p>
                    )}

                    <Botao tipo="submit">
                        {carregando ? 'Entrando...' : 'Entrar no sistema'}
                    </Botao>

                    <div className="login-rodape">
                        Sistema de Gestão MedCare
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Login