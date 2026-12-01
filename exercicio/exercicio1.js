let produto = {
    id: 101,
    nome: "teclado",
    preco: 150,
    estoque: 8,
    categoria: "periféricos"
}

console.log("Valor total: ", produto.preco * produto.estoque)
console.log(produto.nome, " - ", produto.preco, " - Estoque: ", produto.estoque)

const produtoAtualizado = {...produto, estoque: 6}

if (produtoAtualizado.estoque >= 1) {
    console.log("Produto disponível")
} else {
    console.log("Produto esgotado")
}