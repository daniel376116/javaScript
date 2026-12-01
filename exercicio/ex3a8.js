const produtos = [
  { id: 1, nome: "Mouse sem fio", categoria: "Periféricos", preco: 89.90, estoque: 15, ativo: true },
  { id: 2, nome: "Teclado mecânico", categoria: "Periféricos", preco: 249.90, estoque: 8, ativo: true },
  { id: 3, nome: "Monitor 24 polegadas", categoria: "Monitores", preco: 799.90, estoque: 5, ativo: true },
  { id: 4, nome: "Cabo HDMI", categoria: "Acessórios", preco: 29.90, estoque: 0, ativo: true },
  { id: 5, nome: "Headset USB", categoria: "Áudio", preco: 159.90, estoque: 12, ativo: true },
  { id: 6, nome: "Webcam HD", categoria: "Periféricos", preco: 189.90, estoque: 0, ativo: false },
  { id: 7, nome: "Monitor 27 polegadas", categoria: "Monitores", preco: 1199.90, estoque: 3, ativo: true },
  { id: 8, nome: "Caixa de som", categoria: "Áudio", preco: 119.90, estoque: 7, ativo: false },
  { id: 9, nome: "Hub USB", categoria: "Acessórios", preco: 69.90, estoque: 20, ativo: true },
  { id: 10, nome: "Mousepad", categoria: "Acessórios", preco: 24.90, estoque: 25, ativo: true }
];

// EXERCÍCIO 3
console.log(produtos[0].nome); // Acessando o nome do primeiro produto
console.log(produtos[2].preco.toFixed(2)); // Acessando o preço do terceiro produto
console.log("Produtos cadastrados: ", produtos.length); // Quantidade de produtos cadastrados

produtos.forEach(produto => {
  console.log(produto.id, " - ",produto.nome," - ","R$", produto.preco.toFixed(2));
})

console.log("----PRODUTOS DA CATEGORIA ACESSÓRIOS----")
let categoriaAcessorios = produtos.filter(produto => produto.categoria === "Acessórios");
console.log(categoriaAcessorios);

console.log("----PRODUTOS COM PREÇO MENOR QUE 100----")
let precoMenorQue100 = produtos.filter(produto => produto.preco < 100);
console.log(precoMenorQue100);

console.log("----PRODUTOS COM ESTOQUE MAIOR QUE 0----")
let produtosEstoqueMaiorQue0 = produtos.filter(produto => produto.estoque > 0);
console.log(produtosEstoqueMaiorQue0);

console.log("----PRODUTOS ATIVOS E COM ESTOQUE MAIOR QUE 0----")
let produtosAtivosEEstoqueMaiorQue0 = produtos.filter(produto => produto.ativo && produto.estoque > 0);
console.log(produtosAtivosEEstoqueMaiorQue0);

// EXERCÍCIO 4

let buscarProdutoPorId = produtos.find(produto => produto.id === 99);

if (buscarProdutoPorId === undefined) {
  console.log("Produto não encontrado");
} else {
    console.log("Produto encontrado: ", buscarProdutoPorId);
}

// EXERCÍCIO 5

let nomesProdutos = produtos.map(produto => produto.nome);
console.log(nomesProdutos);

let resumosProdutos = produtos.map(produto => {
    return {
        id: produto.id,
        nome: produto.nome,
        preco: produto.preco
    };
});
console.log(resumosProdutos);

// EXERCÍCIO 6

let produtoId2 = produtos.find(produto => produto.id === 2);
const produtoAtualizado = {...produtoId2, preco: 219.90};

console.log("PRODUTO DE ID 2 DESATUALIZADO: ");
console.log(produtoId2);

console.log("PRODUTO DE ID 2 ATUALIZADO: ");
console.log(produtoAtualizado);

// EXERCÍCIO 7

const produtosAtualizados = produtos.map(produto => produto.id === 5 ? {...produto, estoque: 10} : produto);

console.log("PRODUTO DESATUALIZADOS: ");
console.log(produtos);

console.log("PRODUTOS ATUALIZADOS: ");
console.log(produtosAtualizados);

// EXERCÍCIO 8

let produtosComNovo = [...produtos, { id: 11, nome: "Teclado", categoria: "Acessórios", preco: 199.90, estoque: 15, ativo: true }];

console.log("PRODUTOS DO VETOR ORIGINAL: ");
console.log(produtos.length);

console.log("QUANTIDADE DE PRODUTOS COM NOVO CADASTRADO: ");
console.log(produtosComNovo.length);

let produtosSemRemovido = [...produtos, produtos.pop.filter(produto => produto.id === 6)];
console.log("QUANTIDADE DE PRODUTOS SEM O PRODUTO DE ID 6: ");
console.log(produtosSemRemovido.length);