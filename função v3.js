function selecionarElite(Kmpercorridos){
    let elite = Kmpercorridos.filter(km => km > 12)

    return `${elite.length} jogadores que foram elite: ${elite.join("Km, ")}Km`

}

console.log(selecionarElite([12, 13, 17, 10, 14]))