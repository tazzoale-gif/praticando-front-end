function analisarDesempenho(Kmpercorridos) {
    let total = Kmpercorridos.reduce((acm, val) => acm + val, 0)
    let recorde = Math.max(...Kmpercorridos)
    return `O recorde foi de ${recorde} e a soma de todos os KMs percorridos foi de ${total.toFixed(1)}`
}

console.log(analisarDesempenho([17, 13, 10, 15, 8]))