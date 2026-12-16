const readline = require("readline-sync");

const nome = readline.question("Digite o nome do produto: ");
const preco = readline.questionFloat("Digite o preco do produto: ");
const quantidade = readline.questionInt("Digite a quantidade do produto: ");
const valorEstoque = preco * quantidade;

const produto = {
    id: 1,
    nome: nome,
    preco: preco,
    quantidade: quantidade
};

console.log("=== Dados do Produto ===");
console.log(`Nome: ${produto.nome}`);
console.log(`Preço: R$ ${produto.preco.toFixed(2)}`);
console.log(`Quantidade: ${produto.quantidade}`);
console.log(`Valor em Estoque: R$ ${valorEstoque.toFixed(2)}`);