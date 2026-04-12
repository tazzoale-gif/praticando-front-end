let carrinho = [{
    nome: "PS5",
    preco: 4000},

    {nome: "Iphone 15",
    preco: 4800},

    {nome: "Televisão",
    preco: 3500}
]

let total = carrinho.reduce((acm, val) => acm + val.preco, 0);
console.log(`O valor total do seu carrinho é de ${total.toFixed(2)}R$`)