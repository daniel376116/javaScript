let produtos = [
    {id: 1, nome: "Produto 1", preco: 80},
    {id: 2, nome: "Produto 2", preco: 120},
    {id: 3, nome: "Produto 3", preco: 60}
]

const produtoEncontrado = produtos.find(produto => produto.id === 2)

console.log(produtoEncontrado)

const produtoEncontrado2 = produtos.find(produto => produto.id === 99)

if (produtoEncontrado2 === undefined) {
    console.log("Produto não encontrado")
} else {
    console.log(produtoEncontrado2)
}