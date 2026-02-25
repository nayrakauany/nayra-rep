// Função que exibe mensagem (recebe texto para reutilização)
function falar(message) {
  alert(message);
  console.log(message);
}

// Conecta botões ao comportamento de forma segura (verifica existência)
const botao = document.getElementById("btnFala");
if (botao) {
  botao.addEventListener("click", function () {
    falar("Olá! Eu sou um botão com Javascript");
  });
}

const botao2 = document.getElementById("btnFala2");
if (botao2) {
  botao2.addEventListener("click", function () {
    falar("Olá! Eu sou o segundo botão");
  });
}