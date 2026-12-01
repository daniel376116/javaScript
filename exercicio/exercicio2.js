let cliente = {
    id: 1,
    nome: "Carlos Oliveira",
    endereco: {
        rua: "Rua das Flores",
        numero: 123,
        cidade: "São Paulo",
        estado: "SP"
    },
    interesses: ["tecnologia", "esportes", "música"]
}

console.log(cliente.endereco.cidade)

console.log(cliente.interesses[0])

const clienteAtualizado = {...cliente, endereco: {cidade: "Rio das flores", estado: "RJ"}}

console.log(clienteAtualizado.endereco)

clienteAtualizado.interesses.forEach(interesse => {
    console.log(interesse)
}) 