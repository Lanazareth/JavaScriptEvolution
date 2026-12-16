console.log("=== Meu Primeiro Programa ===");

const readline = require("readline-sync");

const nome = readline.question("Nome: ");
let idade = readline.questionInt("Idade: ");
const cidade = readline.question("cidade: ");

console.log("==================================================")
console.log(`ola, ${nome} ! voce tem ${idade} anos e mora em ${cidade}`);
console.log("==================================================")
