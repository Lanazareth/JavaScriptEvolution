const readline = require("readline-sync");
console.log("=== provado ou reprovado ===");

const nome = readline.question("nome do aluno: ");
const media = readline.questionFloat("media do aluno: ");

if (media >= 70) {
    console.log(`aluno ${nome} aprovado com media ${media}`);
}else if (media >= 50 && media < 70) {
    console.log(`aluno ${nome} em recuperacao com media ${media}`);
}else {
    console.log(`aluno ${nome} reprovado com media ${media}`);
}