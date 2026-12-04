
import { useEffect, useState } from 'react'
import { Users, Trash2, UserPlus } from 'lucide-react'

import PaginaLayout from '../component/PaginaLayout'
import CampoTexto from '../component/CampoTexto'
import Botao from '../component/Botao'
import { supabase } from '../supabase'

function Pacientes() {
    const [pacientes, setPacientes] = useState([])

    const [nome, setNome] = useState('')
    const [cpf, setCpf] = useState('')
    const [telefone, setTelefone] = useState('')
    const [email, setEmail] = useState('')

    const [carregando, setCarregando] = useState(false)

    useEffect(() => {
        buscarPacientes()
    }, [])

    async function buscarPacientes() {
        const { data, error } = await supabase
            .from('pacientes')
            .select('*')
            .order('nome')

        if (error) {
            console.error(error)
            alert('Erro ao buscar pacientes: ' + error.message)
            return
        }

        setPacientes(data || [])
    }

    async function salvarPaciente(e) {
        e.preventDefault()

        if (!nome || !cpf || !telefone) {
            alert('Preencha nome, CPF e telefone!')
            return
        }

        setCarregando(true)

        const { error } = await supabase
            .from('pacientes')
            .insert({
                nome,
                cpf,
                telefone,
                email: email || null
            })

        setCarregando(false)

        if (error) {
            console.error(error)
            alert('Erro ao salvar: ' + error.message)
            return
        }

        alert('Paciente cadastrado com sucesso!')

        setNome('')
        setCpf('')
        setTelefone('')
        setEmail('')

        buscarPacientes()
    }

    async function excluirPaciente(id) {
        const confirmar = window.confirm(
            'Deseja realmente excluir este paciente?'
        )

        if (!confirmar) return

        const { error } = await supabase
            .from('pacientes')
            .delete()
            .eq('id', id)

        if (error) {
            alert('Erro ao excluir: ' + error.message)
            return
        }

        alert('Paciente excluído!')
        buscarPacientes()
    }

    return (
        <PaginaLayout>
            <div className="titulo-pagina">
                <div>
                    <h1><Users size={27} /> Pacientes</h1>
                    <p>Cadastre e gerencie os pacientes da clínica.</p>
                </div>
            </div>

            <div className="painel-formulario">
                <div className="painel-titulo">
                    <UserPlus size={22} />
                    <h2>Novo paciente</h2>
                </div>

                <form onSubmit={salvarPaciente}>
                    <div className="grade-formulario">
                        <CampoTexto
                            label="Nome completo"
                            value={nome}
                            onChange={e => setNome(e.target.value)}
                            placeholder="Digite o nome"
                        />

                        <CampoTexto
                            label="CPF"
                            value={cpf}
                            onChange={e => setCpf(e.target.value)}
                            placeholder="000.000.000-00"
                        />

                        <CampoTexto
                            label="Telefone"
                            value={telefone}
                            onChange={e => setTelefone(e.target.value)}
                            placeholder="(00) 00000-0000"
                        />

                        <CampoTexto
                            label="E-mail"
                            tipo="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            placeholder="email@exemplo.com"
                        />
                    </div>

                    <Botao tipo="submit">
                        {carregando ? 'Salvando...' : 'Cadastrar paciente'}
                    </Botao>
                </form>
            </div>

            <div className="painel-tabela">
                <div className="painel-titulo">
                    <Users size={22} />
                    <h2>Pacientes cadastrados</h2>
                    <span className="contador">{pacientes.length}</span>
                </div>

                <div className="tabela-responsiva">
                    <table>
                        <thead>
                            <tr>
                                <th>Nome</th>
                                <th>CPF</th>
                                <th>Telefone</th>
                                <th>E-mail</th>
                                <th>Ações</th>
                            </tr>
                        </thead>

                        <tbody>
                            {pacientes.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="tabela-vazia">
                                        Nenhum paciente cadastrado.
                                    </td>
                                </tr>
                            ) : (
                                pacientes.map(paciente => (
                                    <tr key={paciente.id}>
                                        <td>{paciente.nome}</td>
                                        <td>{paciente.cpf}</td>
                                        <td>{paciente.telefone}</td>
                                        <td>{paciente.email || '-'}</td>
                                        <td>
                                            <button
                                                className="botao-excluir"
                                                onClick={() => excluirPaciente(paciente.id)}
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </PaginaLayout>
    )
}

export default Pacientes
