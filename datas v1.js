function datahoje(){
    let agora = new Date()

    let dia = agora.getDate()
    let mes = agora.getMonth() +1
    let ano = agora.getFullYear()

    return `Hoje é dia: ${dia}/${mes}/${ano}`
}

console.log(datahoje())