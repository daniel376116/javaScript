//import './styles/globals.css'
/*import { useState } from 'react'
import CadastroNomes from './components/CadastroNomes/CadastroNomes.jsx'*/
//import CadastroObjetos from './components/CadastroObjetos/CadastroObjetos.jsx'
import ListaUsuarios from "./components/ListaUsuarios/ListaUsuarios"

function App() {
  /*const [quantidade, setQuantidade] = useState(0)
  const [nome, setNome] = useState("")
  const [aberto, setAberto] = useState(false)
  const [itens, setItens] = useState([])
   
  function aumentar() {
    setQuantidade(anterior => anterior + 1)
    
  }

  function diminuir() {
    setQuantidade(anterior => anterior - 1)
  }

  function reset() {
    setQuantidade(0)
  }*/
  
  return (
    /*<>
    <h1>Quantidade: {quantidade}</h1>
    <button onClick={aumentar}>+</button>
    {quantidade > 0 && (
      <button onClick={diminuir}>-</button>
    )}
    <button onClick={reset}>Reset</button>
    <CadastroNomes />
    </>*/

    /*<>  
      <CadastroObjetos />
    </>*/

    <>
    <ListaUsuarios /> 
    </>

  )
}

export default App


