const readline = require("readline-sync");

console.log("=== compras na camtina ===");

const nome = readline.question("nome do produto: ");
const preco = readline.questionFloat("preco do produto: ");
const quantidade = readline.questionInt("quantidade do produto: ");

const total = preco * quantidade;
console.log(`total da compra: ${total.toFixed(2)}`);