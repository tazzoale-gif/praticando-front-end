function baixarArquivo(){
    return new Promise((resolve, reject) => {

        let deuerro = true
        setTimeout(() => {
            if(!deuerro) {
                resolve ("Arquivo baixado com sucesso")
            }
            else{
                reject ("Erro, arquivo não baixado")
            }
        }, 2000);
    })
}

baixarArquivo()
    .then((certo) => {
        console.log(certo)
    })
    .catch((erro) => {
        console.log(erro)
    })
    .finally(() => console.log("Processo finalizado"))