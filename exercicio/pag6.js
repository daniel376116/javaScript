let livros = [
    { titulo: "Dom Quixote", autor: "Miguel de Cervantes", ano: 1605 },
    { titulo: "1984", autor: "George Orwell", ano: 1949 },
    { titulo: "O Senhor dos Anéis", autor: "J.R.R. Tolkien", ano: 1954 }
]

console.log(livros[0].titulo)

livros.forEach (livro => console.log("Título: " + livro.titulo))

let historicos = livros.filter(livro => livro.ano < 1930)
console.log(historicos)