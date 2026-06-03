export default function Alunos({alunos}) {

    return (
        <>
        <h2>Lista de alunos</h2>
        <table>
            <thead>
                <tr>
                    <th>Matrícula</th>
                    <th>Nome</th>
                    <th>Curso</th>
                    <th>Média</th> 
                    <th>Pendências</th>
                </tr>
            </thead>
            <tbody>
                {
                    alunos.map(aluno => (
                        <tr key={aluno.matricula}>
                            <td>{aluno.matricula}</td>
                            <td>{aluno.nome}</td>
                            <td>{aluno.curso}</td>
                            <td>{aluno.media}</td>
                            <td>{aluno.pendencia ? 'Sim' : 'Não'}</td>
                        </tr>
                    ))
                }
            </tbody>

        </table>
        </>
    )
}