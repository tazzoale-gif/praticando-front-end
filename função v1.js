function conversordeminutos(min) {
    let resultado = min / 60
    return `Você ficou ${resultado.toFixed(1)} horas jogando!`
}

console.log(conversordeminutos(130))