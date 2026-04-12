function autenticarUsuario(usuario, senha) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if(usuario === "admin" && senha === "1234"){
                resolve ("Acesso liberado! Bem-vindo, mestre.")
            }
            else{
                reject ("Acesso negado! Credenciais inválidas.")
            }
        }, 2000);
    })
}

autenticarUsuario("admin", "1234")
    .then((certo) => {
        console.log(certo)
    })
    .catch((erro) => {
        console.log(erro)
    })