const fs = require("fs");
const conteudo = fs.readFileSync("produtos.json", "utf-8");
const produtos = JSON.parse(conteudo);


let totalUnidades = 0;
let valorTotalEstoque = 0;


console.log("--- LISTAGEM DE PRODUTOS ---");
produtos.forEach((produto) => {
  const subtotal = produto.quantidade * produto.preco;
  totalUnidades += produto.quantidade;
  valorTotalEstoque += subtotal;


  console.log(` ${produto.nome}: ${produto.quantidade} x R$ ${produto.preco.toFixed(2)} = R$ ${subtotal.toFixed(2)}`)
 });



console.log(`Total: ${totalUnidades} unidades | R$ ${valorTotalEstoque.toFixed(2)}`);

const idBuscado = 1;
const produtoEncontrado = produtos.find((p) => p.id === idBuscado);
console.log(`\nProduto encontrado na busca:`, produtoEncontrado || "Não encontrado");

