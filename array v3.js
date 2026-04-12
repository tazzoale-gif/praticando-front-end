let radarJogadores = [
    { nome: "Musiala", valor: 110, notaTecnica: 9.5 },
    { nome: "Wirtz", valor: 130, notaTecnica: 9.2 },
    { nome: "Antony", valor: 35, notaTecnica: 6.0 },
    { nome: "Simons", valor: 80, notaTecnica: 8.8 },
    { nome: "Bagre Silva", valor: 10, notaTecnica: 4.5 }
];

let elite = radarJogadores.filter(n => n.notaTecnica > 8)

elite.forEach(element => {
    console.log(`Jogador monitorado: ${element.nome}`)
});

let valorTotal = elite.reduce((acm, val) => acm + val.valor, 0)

let media = valorTotal / elite.length

console.log(`O investimento total para contratar a elite é de €${valorTotal.toFixed(2)} milhões`)
console.log(`O valor médio de por jogador de elite é de €${media.toFixed(2)} milhões`)