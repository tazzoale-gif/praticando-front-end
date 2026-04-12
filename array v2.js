let playlist = [
    { nome: "Levitating", duracao: 203 },
    { nome: "Starboy", duracao: 230 },
    { nome: "Blinding Lights", duracao: 200 },
    { nome: "Hype Boy", duracao: 179 }
];

let maisculo = playlist.map(n => n.nome.toUpperCase())

let soma = playlist.reduce((acc, musica) => acc + musica.duracao, 0)

console.log(`A playlist tem ${playlist.length} músicas e o tempo total é de ${soma} segundos`)