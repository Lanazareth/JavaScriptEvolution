const readline = require("readline-sync");
console.log("=== media escolar ===");

const nota1 = readline.questionFloat("nota 1: ");
const nota2 = readline.questionFloat("nota 2: ");
const nota3 = readline.questionFloat("nota 3: ");
const nota4 = readline.questionFloat("nota 4: ");

const media = (nota1 + nota2 + nota3 + nota4) / 4;
console.log(`media: ${media.toFixed(2)}`);