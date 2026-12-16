const fs = require("fs");
const ARQUIVO = "produtos.json";



function carregarProdutos() {
  if (!fs.existsSync(ARQUIVO)) {
    return [];
  }
  const dados = fs.readFileSync(ARQUIVO, "utf-8");
  return JSON.parse(dados);
}


function salvarProdutos(produtos) {
  fs.writeFileSync(ARQUIVO, JSON.stringify(produtos, null, 2), "utf-8");
}


function buscarIndice(produtos, id) {
  return produtos.findIndex((produto) => produto.id === id);
}


function cadastrarProduto(novoProduto) {
  const produtos = carregarProdutos();
  produtos.push(novoProduto);
  salvarProdutos(produtos);
  console.log(` Produto "${novoProduto.nome}" cadastrado!`);
}



function listarProdutos() {
  const produtos = carregarProdutos();
  console.log("\n--- ESTOQUE ATUAL ---");
  console.table(produtos);
}


function atualizarProduto(id, novosDados) {
  const produtos = carregarProdutos();
  const indice = buscarIndice(produtos, id);


  if (indice === -1) {
    console.log(" Produto não encontrado.");
    return;
  }


  produtos[indice] = { ...produtos[indice], ...novosDados };
  salvarProdutos(produtos);
  console.log(`Produto ID ${id} atualizado!`);
}


function excluirProduto(id) {
  const produtos = carregarProdutos();
  const indice = buscarIndice(produtos, id);


  if (indice === -1) {
    console.log(" Produto não encontrado.");
    return;
  }


  produtos.splice(indice, 1);
  salvarProdutos(produtos);
  console.log(` Produto ID ${id} excluído!`);
}


cadastrarProduto({ id: 1, nome: "Mouse", quantidade: 10, preco: 89.90 });
cadastrarProduto({ id: 2, nome: "Teclado", quantidade: 5, preco: 150.00 });
listarProdutos();


atualizarProduto(1, { preco: 95.00, quantidade: 8 });
excluirProduto(2);
listarProdutos();