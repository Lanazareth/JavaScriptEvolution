const readline = require("readline-sync");

console.log("=== analizador de notas ===");

const notas = [];

for (let i = 0; i < 5; i++) {
    const nota = readline.questionFloat(`Digite a nota ${i + 1}: `);
    notas.push(nota);
}    
const maiorNota = Math.max(...notas);
const menorNota = Math.min(...notas);
const media = notas.reduce((acc, curr) => acc + curr, 0) / notas.length;
const notasAcima70 = notas.filter(nota => nota >= 70).length;
const notasAbaixo70 = notas.filter(nota => nota < 70).length;

console.log("=== resultados ===");

console.log(`Maior nota: ${maiorNota}`);
console.log(`Menor nota: ${menorNota}`);
console.log(`Média: ${media.toFixed(2)}`);
console.log(`Notas acima de 70: ${notasAcima70}`);
console.log(`Notas abaixo de 70: ${notasAbaixo70}`);
