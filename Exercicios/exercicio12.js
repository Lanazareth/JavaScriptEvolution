const readline = require("readline-sync");
console.log("=== lista de compras ===");

const produtos = [];

function adicionarProduto() {
    const nome = readline.question("Digite o nome do produto: ");
    const preco = readline.questionFloat("Digite o preco do produto: ");
    produtos.push({ nome, preco });
    console.log("Produto adicionado com sucesso!");
}

function listarProdutos() {
    if (produtos.length === 0) {
        console.log("Nenhum produto cadastrado.");
    } else {
        console.log("=== Produtos cadastrados ===");
        for (let i = 0; i < produtos.length; i++) {
            console.log(`${i + 1}. ${produtos[i].nome} - R$ ${produtos[i].preco.toFixed(2)}`);
        }
    }
}

function pesquisarProduto() {
    const nome = readline.question("Digite o nome do produto a ser pesquisado: ");
    const produto = produtos.find(p => p.nome === nome);
    if (produto) {
        console.log(`Produto encontrado: ${produto.nome} - R$ ${produto.preco.toFixed(2)}`);
    } else {
        console.log("Produto nao encontrado.");
    }
}
    
while (true) {
    console.log("\n=== Menu ===");
    console.log("1. cadastrar produto");
    console.log("2. Listar produtos");
    console.log("3. Pesquisar produto");
    console.log("0. Sair");

    const opcao = readline.questionInt("Escolha uma opcao: ");

    switch (opcao) {
        case 1:
            adicionarProduto();
            break;
        case 2:
            listarProdutos();
            break;
        case 3:
            pesquisarProduto();
            break;
        case 0:
            console.log("Saindo...");
            process.exit(0);
        default:
            console.log("Opcao invalida. Tente novamente.");
    }
}