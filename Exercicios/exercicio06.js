const readline = require("readline-sync");
console.log("=== loja de tecnologia  ===");

const valorCompra = readline.questionFloat("valor da compra: ");
let desconto = 0;

if (valorCompra <= 100) {
    desconto = 0; 
} else if (valorCompra <= 300) {
    desconto = 0.05; 
} else if (valorCompra <= 500) {
    desconto = 0.10; 
} else {
    desconto = 0.15; 
}

const valorDesconto = valorCompra * desconto;
const valorFinal = valorCompra - valorDesconto;

console.log(`valor da compra: ${valorCompra.toFixed(2)}`);
console.log(`desconto: ${valorDesconto.toFixed(2)}`);
console.log(`valor final: ${valorFinal.toFixed(2)}`);

