let produto = {
    nome: "Iphone 15",
    preco: 5000,
    detalhes: {
        cor: "Preto",
        memoria: "125GB",
        estoque: true

    }
}

produto.detalhes.cor = "Titânio Azul"
produto.preco = 5500

console.log(produto)