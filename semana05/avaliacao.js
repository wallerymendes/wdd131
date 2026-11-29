let contador = Number(localStorage.getItem("contadorAvaliacoes")) || 0;

contador++;

localStorage.setItem("contadorAvaliacoes", contador);

document.querySelector("#contador").textContent = contador;

document.querySelector("#anoatual").textContent = new Date().getFullYear();

const dataModificacao = new Date(document.lastModified);

document.querySelector("#ultima-modificacao").textContent =
    "Última Modificação: " +
    dataModificacao.toLocaleDateString("pt-BR") +
    " " +
    dataModificacao.toLocaleTimeString("pt-BR");