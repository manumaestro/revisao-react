export default function PainelAlunos() {
const alunos = [
{ id: 1, nome: "Felipe" },
{ id: 2, nome: "Ana" }
];

return (
<ul>
{/* ❌ ERRO: Olha o que ele colocou dentro das chaves do <li>! */}
{alunos.map(aluno => (
<li key={aluno.id}> {aluno.nome} </li>
))}
</ul>
);
}