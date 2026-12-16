const readline = require("readline-sync");

console.log("=== calculadora basica ===");

const valor1 = readline.questionInt("valor 1: ");
const valor2 = readline.questionInt("valor 2: ");

const soma = valor1 + valor2;
const subtracao = valor1 - valor2;
const multiplicacao = valor1 * valor2;


console.log("==================================================");
console.log(`soma: ${soma}`);
console.log(`subtracao: ${subtracao}`);
console.log(`multiplicacao: ${multiplicacao}`);

if (valor2 !== 0) {
    const divisao = valor1 / valor2;
    const resto = valor1 % valor2;
    console.log(`divisao: ${divisao.toFixed(2)}`);
    console.log(`resto: ${resto}`);
} else {
    console.log("erro: nao e possivel dividir por zero");
}
 
console.log("==================================================");
 