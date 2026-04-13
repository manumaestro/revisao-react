import CartaoUsuario from './components/CartaoUsuario.jsx'
import ContadorTravado from './components/ContadorTravado.jsx'
import ListaInvisivel from './components/ListaInvisivel.jsx'
import PainelAluno from './components/PainelAluno.jsx'
import ListagemAntiga from './components/ListagemAntiga.jsx'
import AlertaPerigoso from './components/AlertaPerigoso.jsx'
import BuscaSegura from './components/BuscaSegura.jsx'
import Mural from './components/Mural.jsx'
import PuxadorInfinito from './components/PuxadorInfinito.jsx'
import CaixaVermelha from './components/CaixaVermelha.jsx'
import FormObject from './components/FormObject.jsx'
import Catalogo from './components/Catalogo.jsx'
import PainelVip from './components/PainelVip.jsx'
import DepositoDuplo from './components/DepositoDuplo.jsx'
import BuscaAtenta from './components/BuscaAtenta.jsx'
import './App.css'

function App() {
  const produtos = [
    { id: 1, nome: 'Martelo' },
    { id: 2, nome: 'Chave de fenda' },
  ]

  return (
    <>
      <CartaoUsuario nomePerfil="Joao Silva" idade={25} />
      <ContadorTravado />
      <ListaInvisivel />
      <PainelAluno />
      <ListagemAntiga />
      <AlertaPerigoso />
      <BuscaSegura />
      <Mural />
      <PuxadorInfinito />
      <CaixaVermelha />
      <FormObject />
      <Catalogo produtos={produtos} />
      <PainelVip isVip />
      <DepositoDuplo />
      <BuscaAtenta />
    </>
  )
}

export default App