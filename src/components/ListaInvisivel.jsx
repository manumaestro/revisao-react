export default function ListaInvisivel() {
const compras = ["Ovo", "Leite", "Pão"];

return (
<ul>
{/* ❌ ERRO ESTÁ AQUI NA SINTAXE DO ESCOPO DA FUNÇÃO! */}
{compras.map(item => (
    <li>{item}</li>
))}
</ul>
);
}