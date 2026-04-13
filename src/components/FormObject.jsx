import { useState } from 'react';

export default function AtualizaOcupacao() {
const [form, setForm] = useState({ nome: "Jonas", empresa: "" });

const alterarEmpresa = () => {
// ❌ ERRO: Essa linha apaga o "nome: Jonas". Adicione o Spread para consertar!
setForm({ ...form, empresa: "SENAI" });
};

return <button onClick={alterarEmpresa}>Mudar Empresa</button>;
}