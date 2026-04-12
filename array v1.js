let precosDolar = [10, 50, 100, 250]

let taxaCambio = 5.01

let precoReal = precosDolar.map(p => p * taxaCambio)

precoReal.forEach(valor => {
    console.log(`Preço convertido: R$${valor.toFixed(2)}`)
});

console.log(`Original em dolar: ${precosDolar}`)