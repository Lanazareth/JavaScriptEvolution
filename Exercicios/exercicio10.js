const readline = require("readline-sync");
console.log("=== cadastro de alunos ===");

const alunos = [];
for (let i = 0; i < 5; i++) {
    const nome = readline.question(`Digite o nome do aluno ${i + 1}: `);
    alunos.push(nome);
}
console.log("Alunos cadastrados:");
for (let i = 0; i < alunos.length; i++) {
    console.log(`${i + 1}. ${alunos[i]}`);
}
console.log(`Total de alunos: ${alunos.length}`);

