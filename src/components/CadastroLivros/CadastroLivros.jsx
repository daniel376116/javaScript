import { useState, useEffect } from "react";

    function CadastroLivros() {
    const [livros, setLivros] = useState([]);

    async function buscarUsuarios() {
        const resposta = await fetch ("http://localhost:9090/livros");
        const dados = await resposta.json();
        setUsuarios(dados);
    }

    useEffect(() => {
        buscarLivros();
    }, []);

    return (
        <div>style={{padding: "20px"}}
            <h2>Lista de livros (API)</h2>
            <ul>
                {livros.forEach(livro => (
                    <li> {livro.id} {livro.titulo} {livro.autor} {livro.anoPublicacao}</li>
                ))}
            </ul>
        </div>
    );
}

export default CadastroLivros;