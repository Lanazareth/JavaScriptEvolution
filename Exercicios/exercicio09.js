const readline = require("readline-sync");
console.log("=== calculadora com funçoes ===");

function somar(a, b) {
        return a + b;
    }
function subtrair(a, b) {
        return a - b;
    }
function multiplicar(a, b) {
        return a * b;
    }
 function dividir(a, b) {
        if (b === 0) {
            console.log("Erro: divisao por zero nao e permitida.");
            return null;
        }
        return a / b;
    }

console.log("Operacoes disponiveis:");
console.log("1. Somar");
console.log("2. Subtrair");
console.log("3. Multiplicar");
console.log("4. Dividir");

const opcao = readline.questionInt("Escolha uma operacao (1-4): ");
const num1 = readline.questionFloat("Digite o primeiro numero: ");
const num2 = readline.questionFloat("Digite o segundo numero: ");

let resultado;

switch (opcao) {
    case 1:
        resultado = somar(num1, num2);
        break;
    case 2:
        resultado = subtrair(num1, num2);
        break;
    case 3:
        resultado = multiplicar(num1, num2);
        break;
    case 4:
        resultado = dividir(num1, num2);
        break;
    default:
        console.log("Opcao invalida.");
        break;
}

    
if (resultado !== null) {
        console.log(`O resultado e: ${resultado}`);
}