function buscarUsuario(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve ({
                id: 1,
                nome: "Musiala",
                posicao: "Meio-campista"
            })
        }, 1500);
    })
}

buscarUsuario()
    .then((certo) => {
        console.log(`Usuário encontrado: ${certo.nome} que joga de posição ${certo.posicao}`)
    })
    .finally(() => console.log("Usuário identificado"))