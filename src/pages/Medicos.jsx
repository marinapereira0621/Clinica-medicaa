import { useEffect, useState } from 'react'
import { Stethoscope, Trash2, UserPlus } from 'lucide-react'

import PaginaLayout from '../component/PaginaLayout'
import CampoTexto from '../component/CampoTexto'
import Botao from '../component/Botao'
import { supabase } from '../supabase'

function Medicos() {
    const [medicos, setMedicos] = useState([])
    const [nome, setNome] = useState('')
    const [crm, setCrm] = useState('')
    const [especialidade, setEspecialidade] = useState('')
    const [telefone, setTelefone] = useState('')
    const [carregando, setCarregando] = useState(false)

    useEffect(() => {
        buscarMedicos()
    }, [])

    async function buscarMedicos() {
        const { data, error } = await supabase
            .from('medicos')
            .select('*')
            .order('nome')

        if (error) {
            console.error('Erro ao buscar médicos:', error)
            alert('Não foi possível carregar os médicos.')
            return
        }

        setMedicos(data || [])
    }

    async function salvarMedico(e) {
        e.preventDefault()

        if (!nome || !crm || !especialidade) {
            alert('Preencha nome, CRM e especialidade!')
            return
        }

        setCarregando(true)

        const { error } = await supabase
            .from('medicos')
            .insert([
                {
                    nome,
                    crm,
                    especialidade,
                    telefone: telefone || null
                }
            ])

        setCarregando(false)

        if (error) {
            console.error('Erro ao salvar médico:', error)
            alert('Erro ao salvar: ' + error.message)
            return
        }

        alert('Médico cadastrado com sucesso!')

        setNome('')
        setCrm('')
        setEspecialidade('')
        setTelefone('')

        buscarMedicos()
    }

    async function excluirMedico(id) {
        const confirmar = window.confirm(
            'Deseja realmente excluir este médico?'
        )

        if (!confirmar) return

        const { error } = await supabase
            .from('medicos')
            .delete()
            .eq('id', id)

        if (error) {
            alert('Erro ao excluir: ' + error.message)
            return
        }

        buscarMedicos()
    }

    return (
        <PaginaLayout>
            <div className="titulo-pagina">
                <div>
                    <h1><Stethoscope size={27} /> Médicos</h1>
                    <p>Cadastre e gerencie os médicos da clínica.</p>
                </div>
            </div>

            <div className="painel-formulario">
                <div className="painel-titulo">
                    <UserPlus size={22} />
                    <h2>Novo médico</h2>
                </div>

                <form onSubmit={salvarMedico}>
                    <div className="grade-formulario">
                        <CampoTexto
                            label="Nome completo"
                            value={nome}
                            onChange={e => setNome(e.target.value)}
                            placeholder="Digite o nome"
                        />

                        <CampoTexto
                            label="CRM"
                            value={crm}
                            onChange={e => setCrm(e.target.value)}
                            placeholder="Número do CRM"
                        />

                        <CampoTexto
                            label="Especialidade"
                            value={especialidade}
                            onChange={e => setEspecialidade(e.target.value)}
                            placeholder="Ex.: Cardiologia"
                        />

                        <CampoTexto
                            label="Telefone"
                            value={telefone}
                            onChange={e => setTelefone(e.target.value)}
                            placeholder="(00) 00000-0000"
                        />
                    </div>

                    <Botao tipo="submit">
                        {carregando ? 'Salvando...' : 'Cadastrar médico'}
                    </Botao>
                </form>
            </div>

            <div className="painel-tabela">
                <div className="painel-titulo">
                    <Stethoscope size={22} />
                    <h2>Médicos cadastrados</h2>
                    <span className="contador">{medicos.length}</span>
                </div>

                <div className="tabela-responsiva">
                    <table>
                        <thead>
                            <tr>
                                <th>Nome</th>
                                <th>CRM</th>
                                <th>Especialidade</th>
                                <th>Telefone</th>
                                <th>Ações</th>
                            </tr>
                        </thead>

                        <tbody>
                            {medicos.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="tabela-vazia">
                                        Nenhum médico cadastrado.
                                    </td>
                                </tr>
                            ) : (
                                medicos.map(medico => (
                                    <tr key={medico.id}>
                                        <td>{medico.nome}</td>
                                        <td>{medico.crm}</td>
                                        <td>{medico.especialidade}</td>
                                        <td>{medico.telefone || '-'}</td>
                                        <td>
                                            <button
                                                className="botao-excluir"
                                                onClick={() => excluirMedico(medico.id)}
                                                title="Excluir médico"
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

export default Medicos