const readline = require("readline-sync");
console.log("=== gerador de tabuada  ===");

const numero = readline.questionInt("Digite um numero: ");
console.log(`Tabuada do ${numero}:`);


for (let i = 1; i <= 10; i++) {
    console.log(`${numero} x ${i} = ${numero * i}`);
}
