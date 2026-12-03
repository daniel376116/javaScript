import { useState } from 'react'
import './styles/globals.css'


function App() {
  const [quantidade, setQuantidade] = useState(0)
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
  }
  
  return (
    <>
    <h1>Quantidade: {quantidade}</h1>
    <button onClick={aumentar}>+</button>
    {quantidade > 0 && (
      <button onClick={diminuir}>-</button>
    )}
    <button onClick={reset}>Reset</button>
    </>
  )
}

export default App


