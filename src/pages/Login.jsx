
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { HeartPulse, LockKeyhole, Activity } from 'lucide-react'
import CampoTexto from '../component/CampoTexto'
import Botao from '../component/Botao'
import { supabase } from '../supabase'
import imagemLogin from '../imagens/sua-imagem.jpg'
import './Login.css'

function Login() {
    const navegar = useNavigate()

    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [mensagem, setMensagem] = useState('')
    const [carregando, setCarregando] = useState(false)

    async function entrar(e) {
        e.preventDefault()
        setMensagem('')

        if (!email.trim() || !senha) {
            setMensagem('Preencha todos os campos!')
            return
        }

        setCarregando(true)

        try {
            const { error } = await supabase.auth.signInWithPassword({
                email: email.trim(),
                password: senha
            })

            if (error) {
                setMensagem('E-mail ou senha incorretos!')
            } else {
                navegar('/dashboard')
            }
        } catch (error) {
            setMensagem('Erro inesperado ao fazer login.')
            console.error(error)
        } finally {
            setCarregando(false)
        }
    }

    return (
        <div className="pagina-login">

            <div className="login-lateral">
                <img
                    src={imagemLogin}
                    alt="Imagem da clínica"
                    className="login-imagem"
                />

                <div className="login-overlay"></div>

                <div className="login-conteudo">
                    <div className="login-logo">
                        <HeartPulse size={38} />
                    </div>

                    <span className="login-identificacao">
                        CLÍNICA MÉDICA
                    </span>

                    <h1>MedCare</h1>

                    <h2>
                        Tecnologia e cuidado para uma saúde melhor.
                    </h2>

                    <p>
                        Cuidado, saúde e bem-estar para transformar
                        sua qualidade de vida.
                    </p>

                    <div className="login-ilustracao">
                        <Activity size={100} strokeWidth={1.2} />
                    </div>

                    <div className="login-detalhes">
                        Cuidado em cada detalhe.
                    </div>
                </div>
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

                    <p className="login-descricao">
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
                        <p className="mensagem-erro">
                            {mensagem}
                        </p>
                    )}

                    <Botao tipo="submit" disabled={carregando}>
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
