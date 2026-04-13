let atual = new Date(); 
// Formato: Ano-Mês-Dia
let vencimento = new Date("2026-04-20"); 

let sub = vencimento - atual;

// Sua conta matemática perfeita:
let dias = Math.ceil(sub / (1000 * 60 * 60 * 24));

console.log(`Falta ${dias} dias para o vencimento do prazo!`);