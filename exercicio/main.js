// 1.
let frutas = ["Uva", "Abacaxi", "Banana"]

console.log(frutas)

// 2.
let cores = ["Azul", "Verde", "Amarelo", "Rosa"]
console.log(cores[1])

// 3.
let animais = ["Cachorro", "Cavalo", "Vaca"]
animais[1] = "Gato"

console.log(animais)

// 4.
let nomes = ["Ana", "Helena"]
console.log(nomes)

nomes.push("Aurora")

console.log(nomes)

// 5.
let numeros = [0,2,3,14,15]
console.log(numeros.length)


// PARTE 2

// 1.
let nmrPares = numeros.filter(numero => numero % 2 === 0)
console.log(nmrPares)

// 2.
numeros.forEach(numero => {
    if(numero > 10){
        console.log(numero)
    }
})

// 3.
nomes.forEach(nome => {
    if(nome.length < 5) {
        console.log(nome)
    }
})

// 4.
let nmrDiferentesZero = numeros.filter(numero => numero != 0)
console.log(nmrDiferentesZero)

// 5.
let paises = ["Bélgica", "Paraguai", "França"]
console.log(paises)

paises.pop()

console.log(paises)


// 6.
let senha = "Admin"

if(senha.length >= 8) {
    console.log("Senha válida!")
} else {
    console.log("A senha deve conter no mínimo 8 caracteres")
}