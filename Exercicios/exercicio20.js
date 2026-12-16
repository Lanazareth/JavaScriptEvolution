const fs = require('fs');
const readline = require('readline/promises');
const { stdin: input, stdout: output } = require('process');


const ARQUIVO_DB = 'estoque.json';


function carregarDados() {
  if (!fs.existsSync(ARQUIVO_DB)) {
    const dadosIniciais = { proximoId: 1, produtos: [] };
    salvarDados(dadosIniciais);
    return dadosIniciais;
  }
  const conteudo = fs.readFileSync(ARQUIVO_DB, 'utf-8');
  return JSON.parse(conteudo);
}


function salvarDados(dados) {
  fs.writeFileSync(ARQUIVO_DB, JSON.stringify(dados, null, 2), 'utf-8');
}


function validarTextoNaoVazio(texto) {
  return typeof texto === 'string' && texto.trim().length > 0;
}


function validarPreco(valor) {
  const num = Number(valor);
  return Number.isFinite(num) && num > 0;
}


function validarQuantidadeNaoNegativa(valor) {
  const num = Number(valor);
  return Number.isInteger(num) && num >= 0;
}


function validarInteiroPositivo(valor) {
  const num = Number(valor);
  return Number.isInteger(num) && num > 0;
}


async function main() {
  const rl = readline.createInterface({ input, output });
  let db = carregarDados();
  let opcao = '';


  while (opcao !== '0') {
    console.log('\n====================================');
    console.log('         TECHSTORE SYSTEM           ');
    console.log('====================================');
    console.log('1 - Cadastrar produto   | 5 - Excluir produto');
    console.log('2 - Listar produtos     | 6 - Entrada de estoque');
    console.log('3 - Consultar por ID    | 7 - Saída de estoque');
    console.log('4 - Atualizar produto   | 8 - Relatório de estoque');
    console.log('0 - Encerrar');
    console.log('====================================');


    opcao = (await rl.question('Escolha uma opção: ')).trim();


    switch (opcao) {
      case '1': { 
        const nome = await rl.question('Nome do produto: ');
        if (!validarTextoNaoVazio(nome)) {
          console.log(' Erro: O nome não pode ser vazio.');
          break;
        }


        const categoria = await rl.question('Categoria: ');
        if (!validarTextoNaoVazio(categoria)) {
          console.log(' Erro: A categoria não pode ser vazia.');
          break;
        }


        const precoStr = await rl.question('Preço: ');
        if (!validarPreco(precoStr)) {
          console.log(' Erro: O preço deve ser numérico e maior que zero.');
          break;
        }


        const qtdStr = await rl.question('Quantidade inicial: ');
        if (!validarQuantidadeNaoNegativa(qtdStr)) {
          console.log(' Erro: A quantidade deve ser um número inteiro não negativo.');
          break;
        }


        
        const novoProduto = {
          id: db.proximoId,
          nome: nome.trim(),
          categoria: categoria.trim(),
          preco: Number(precoStr),
          quantidade: Number(qtdStr)
        };


        db.produtos.push(novoProduto);
        db.proximoId += 1;
        salvarDados(db);
        console.log(` Produto cadastrado com sucesso! ID: ${novoProduto.id}`);
        break;
      }


      case '2': { 
        if (db.produtos.length === 0) {
          console.log(' Nenhum produto cadastrado.');
        } else {
          console.table(db.produtos);
        }
        break;
      }


      case '3': { 
        const id = Number(await rl.question('Digite o ID do produto: '));
        const produto = db.produtos.find(p => p.id === id);

        
        if (!produto) {
          console.log(' Erro: Produto não encontrado.');
        } else {
          console.log('\n--- Detalhes do Produto ---');
          console.log(produto);
        }
        break;
      }


      case '4': { 
        const id = Number(await rl.question('Digite o ID do produto para atualizar: '));
        const produto = db.produtos.find(p => p.id === id);


        if (!produto) {
          console.log(' Erro: Produto não encontrado.');
          break;
        }


        const novoNome = await rl.question(`Novo nome (${produto.nome}): `);
        const novaCategoria = await rl.question(`Nova categoria (${produto.categoria}): `);
        const novoPrecoStr = await rl.question(`Novo preço (${produto.preco}): `);
        const novaQtdStr = await rl.question(`Nova quantidade (${produto.quantidade}): `);


        if (!validarTextoNaoVazio(novoNome) || !validarTextoNaoVazio(novaCategoria)) {
          console.log(' Erro: Nome e categoria não podem ser vazios.');
          break;
        }
        if (!validarPreco(novoPrecoStr)) {
          console.log(' Erro: Preço inválido.');
          break;
        }
        if (!validarQuantidadeNaoNegativa(novaQtdStr)) {
          console.log(' Erro: Quantidade inválida.');
          break;
        }


        produto.nome = novoNome.trim();
        produto.categoria = novaCategoria.trim();
        produto.preco = Number(novoPrecoStr);
        produto.quantidade = Number(novaQtdStr);


        salvarDados(db);
        console.log(' Produto atualizado com sucesso!');
        break;
      }


      case '5': { // Excluir produto
        const id = Number(await rl.question('Digite o ID do produto para excluir: '));
        const indice = db.produtos.findIndex(p => p.id === id);


        if (indice === -1) {
          console.log('Erro: Produto não encontrado.');
          break;
        }


        db.produtos.splice(indice, 1);
        salvarDados(db);
        console.log(' Produto excluído com sucesso! (O próximo ID continua crescente)');
        break;
      }


      case '6': { // Entrada de estoque
        const id = Number(await rl.question('ID do produto para entrada: '));
        const produto = db.produtos.find(p => p.id === id);


        if (!produto) {
          console.log(' Erro: Produto não encontrado.');
          break;
        }


        const entradaStr = await rl.question('Quantidade de entrada: ');
    
        if (!validarInteiroPositivo(entradaStr)) {
          console.log(' Erro: A entrada deve ser um número inteiro maior que zero.');
          break;
        }


        produto.quantidade += Number(entradaStr);
        salvarDados(db);
        console.log(` Entrada registrada! Novo estoque de ${produto.nome}: ${produto.quantidade}`);
        break;
      }


      case '7': { // Saída de estoque
        const id = Number(await rl.question('ID do produto para saída: '));
        const produto = db.produtos.find(p => p.id === id);


        if (!produto) {
          console.log(' Erro: Produto não encontrado.');
          break;
        }


        const saidaStr = await rl.question('Quantidade de saída: ');
        if (!validarInteiroPositivo(saidaStr)) {
          console.log('Erro: A saída deve ser um número inteiro maior que zero.');
          break;
        }


        const qtdSaida = Number(saidaStr);
      
        if (qtdSaida > produto.quantidade) {
          console.log(` Erro: Estoque insuficiente (Disponível: ${produto.quantidade}).`);
          break;
        }


        produto.quantidade -= qtdSaida;
        salvarDados(db);
        console.log(`Saída registrada! Novo estoque de ${produto.nome}: ${produto.quantidade}`);
        break;
      }


      case '8': {
        console.log('\n--- RELATÓRIO DE ESTOQUE ---');
        if (db.produtos.length === 0) {
          console.log('Nenhum produto no estoque.');
          break;
        }


        let totalUnidades = 0;
        let valorTotalGeral = 0;
        const alertas = [];


        db.produtos.forEach(p => {
          const subtotal = p.quantidade * p.preco;
          totalUnidades += p.quantidade;
          valorTotalGeral += subtotal;


          const nomeFormatado = p.nome.padEnd(20, ' ');
          console.log(` ${nomeFormatado} ${p.quantidade} x R$ ${p.preco.toFixed(2)} = R$ ${subtotal.toFixed(2)}`);


          if (p.quantidade < 5) {
            alertas.push(`ALERTA: ${p.nome} - estoque baixo`);
          }
        });


        alertas.forEach(alerta => console.log(alerta));
        console.log(` ${db.produtos.length} produtos | ${totalUnidades} unidades | Total: R$ ${valorTotalGeral.toFixed(2)}`);
        break;
      }


      case '0':
        console.log('Encerrando o sistema...');
        break;


      default:
        console.log('❌ Opção inválida. Tente novamente.');
    }
  }


  rl.close();
}


main();