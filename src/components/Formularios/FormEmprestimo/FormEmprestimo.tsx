import { JSX, useState, useEffect, } from "react";
import estilo from './FormEmprestimo.module.css';
import AlunoDTO from "../../../interfaces/AlunoInterface";
import AlunoRequests from "../../../fetch/AlunoRequests";
import LivroDTO from "../../../interfaces/LivroInterface";
import LivroRequests from "../../../fetch/LivroRequests";
import { data } from "react-router-dom";
import { STATUS_EMPRESTIMO } from "../../../appConfig";
import EmprestimoRequests from "../../../fetch/EmprestimoRequests";

function FormEmprestimo(): JSX.Element {
    const [statusEmprestimo, setStatusEmprestimo] = useState<string[]>([]);
    const [alunos, setAlunos] = useState<AlunoDTO[]>([]);
    const [livros, setLivros] = useState<LivroDTO[]>([]);
    const [formData, setFormData] = useState({
        idAluno: 0,
        idLivro: 0,
        dataEmprestimo: new Date().toISOString().slice(0, 10),
        dataDevolucao: '',
        statusEmprestimo: ''
    })

    useEffect(() => {
        const fetchAlunos = async () => {
            try {
                const alunos: AlunoDTO[] | AlunoDTO | null = await AlunoRequests.listarAlunos();
                setAlunos(alunos ? (Array.isArray(alunos) ? alunos : [alunos]) : []);
            } catch (error) {
                console.error(`Erro ao buscar lista de alunos. ${error}`);
                alert("Erro ao recuperar lista de alunos.");
            }
        }

        fetchAlunos();
        
        const fetchLivros = async () => {
            try {
                const livros: LivroDTO[] | LivroDTO | null = await LivroRequests.listarLivros();
                setLivros(livros ? (Array.isArray(livros) ? livros : [livros]) : []);
            } catch (error) {
                console.error(`Erro ao buscar lista de livros. ${error}`);
                alert("Erro ao recuperar lista de livros.");
            }
        }

        fetchLivros();

        setStatusEmprestimo(Object.values(STATUS_EMPRESTIMO));
    }, []);

    const handleSubmit = async (formData: {
        idAluno: number, idLivro: number, dataEmprestimo: string, dataDevolucao: string, statusEmprestimo: string
    }) => {
        if (new Date(formData.dataDevolucao) <= new Date(formData.dataEmprestimo)) {
            alert("A data de devolução deve ser posterior à data do empréstimo.");
            return;
        }

        const resposta = await EmprestimoRequests.enviarFormularioEmprestimo(formData);
        resposta ?
        alert("Empréstimo cadastrado com sucesso!") :
        alert("Erro ao cadastrar o empréstimo.");
    }

    const handleChange = (e: any) => {
        const {name, value} = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }))
    }

    return (
        <section className={estilo['sec-form-emprestimo']}>
            <h1>Cadastro de Empréstimo</h1>
            <form action="" method="post" className={estilo['form-emprestimo']}
            onSubmit = {(e) => { e.preventDefault(); handleSubmit(formData); }}>
                <label htmlFor="">
                    Aluno
                    <select 
                    value={formData.idAluno}
                    onChange={handleChange}
                    name="idAluno"
                    required>
                        <option value=""> Selecione o aluno</option>
                        {alunos.map(aluno => (
                            <option key={aluno.idAluno} value={aluno.idAluno}>
                                {aluno.nome} {aluno.sobrenome} 
                            </option>
                        ))}
                    </select>
                </label>

                <label htmlFor="">
                    Livro
                    <select 
                    value={formData.idLivro}
                    onChange={handleChange}
                    name="idLivro"
                    required>
                        <option value=""> Selecione o livro</option>
                        {livros.map(livro => (
                            <option key={livro.idLivro} value={livro.idLivro}>
                                {livro.titulo}
                            </option>
                        ))}
                    </select>
                </label>
                <label htmlFor="">
                    Data do Empréstimo
                    <input 
                    type="date"
                    name="dataEmprestimo"
                    id="dataEmprestimo" 
                    value={formData.dataEmprestimo}
                    onChange={handleChange}
                    required/>
                </label>

                <label htmlFor="">
                    Data de Devolução
                    <input 
                    type="date"
                    name="dataDevolucao"
                    id="dataDevolucao"
                    value={formData.dataDevolucao}
                    onChange={handleChange}
                    required />
                </label>

                <label htmlFor="">
                    Status do Empréstimo
                    <select 
                    value={formData.statusEmprestimo}
                    onChange={handleChange}
                    name="statusEmprestimo"
                    required>
                    <option value=""> Selecione o status do empréstimo</option>
                        {statusEmprestimo.map((status, id) => (
                            <option key={id} value={status}>
                                {status}
                            </option>
                        ))}
                </select>
                </label>
                
                <input type="submit" value="ENVIAR"/>
            </form>
        </section>
    )
}

export default FormEmprestimo;