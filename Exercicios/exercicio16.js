const readline = require("readline-sync");
console.log("=== atualizar e excluir produtos ===");
// Amplie o exercício 15 para alterar nome, preço ou quantidade e excluir pelo ID. Use a função de busca e
// trate IDs inexistentes. O CRUD ainda funciona somente em memória.

const produtos = [];
let id = 1;

function buscarIndice(produtos, id) {
    return produtos.findIndex(produto => produto.id === id);
}

function adicionarProduto() {
    const nome = readline.question("Digite o nome do produto: ");
    const preco = readline.questionFloat("Digite o preco do produto: ");
    const quantidade = readline.questionInt("Digite a quantidade do produto: ");

    const produto = {
        id: id++,
        nome: nome,
        preco: preco,
        quantidade: quantidade
    };

    produtos.push(produto);
    console.log("Produto adicionado com sucesso!");
}


function listarProdutos() {
    if (produtos.length === 0) {
        console.log("Nenhum produto cadastrado.");
    } else {
        console.log("=== Produtos cadastrados ===");
        for (let i = 0; i < produtos.length; i++) {
            console.log(`${produtos[i].id}. ${produtos[i].nome} - R$ ${produtos[i].preco.toFixed(2)} (Quantidade: ${produtos[i].quantidade})`);
        }
    }
}

function atualizarProduto() {
    const id = readline.questionInt("Digite o ID do produto a ser atualizado: ");
    const indice = buscarIndice(produtos, id);
    if (indice !== -1) {
        const nome = readline.question("Digite o novo nome do produto: ");
        const preco = readline.questionFloat("Digite o novo preco do produto: ");
        const quantidade = readline.questionInt("Digite a nova quantidade do produto: ");

        produtos[indice].nome = nome;
        produtos[indice].preco = preco;
        produtos[indice].quantidade = quantidade;

        console.log("Produto atualizado com sucesso!");
    } else {
        console.log("Produto não encontrado.");
    }
}
function excluirProduto() {
    const id = readline.questionInt("Digite o ID do produto a ser excluído: ");
    const indice = buscarIndice(produtos, id);

    if (indice !== -1) {
        produtos.splice(indice, 1);
        console.log("Produto excluido com sucesso!");
    } else {
        console.log("Produto não encontrado.");
    }
}

while (true) {
    console.log("\n=== Menu ===");
    console.log("1. cadastrar produto");
    console.log("2. Listar produtos");
    console.log("3. Pesquisar produto por ID");
    console.log("4. Atualizar produto");
    console.log("5. Excluir produto");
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
            const id = readline.questionInt("Digite o ID do produto a ser pesquisado: ");
            const indice = buscarIndice(produtos, id);
            if (indice !== -1) {
                console.log(`Produto encontrado: ${produtos[indice].nome} - R$ ${produtos[indice].preco.toFixed(2)} (Quantidade: ${produtos[indice].quantidade})`);
            } else {
                console.log("Produto não encontrado.");
            }
            break;
        case 4:
            atualizarProduto();
            break;
        case 5:
            excluirProduto();
            break;
        case 0:
            console.log("Saindo...");
            process.exit(0);
        default:
            console.log("Opcao invalida. Tente novamente.");
    }
}

