const readline = require("readline-sync");
console.log("=== sistema de autenticacao  ===");

const usuario = readline.question("usuario: ");
const senha = readline.question("senha: ", { hideEchoBack: true });

if (usuario === "admin" && senha === "1234") {
    console.log("acesso permitido");
} else {
    console.log("acesso negado");
}

