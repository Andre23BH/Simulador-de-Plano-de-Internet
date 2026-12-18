let formulario = document.querySelector("#formulario");
let nome = document.querySelector("#nome");
let plano = document.querySelector("#plano");
let adicional = document.querySelector("#adicional");
let resultado = document.getElementById("resultado");
let limpar = document.getElementById("limpar");

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    let nomeCliente = nome.value.trim();
    let planoCliente = plano.value;
    let adicionalCliente = adicional.value;

    if (nomeCliente === "" || planoCliente === "" || adicionalCliente === "") {
        resultado.textContent = "Preencha todos os campos do formulário.";
        resultado.style.color = "red";
    } else {
        let valorPlano = Number(planoCliente);
        let valorAdicional = Number(adicionalCliente);
        let valorTotal = valorPlano + valorAdicional;
        let nomePlano = plano.selectedOptions[0].textContent;
        let nomeAdicional = adicional.selectedOptions[0].textContent;

        resultado.style.color = "green";

        resultado.textContent = `Formulário realizado
        \nCliente: ${nomeCliente}
        \nPlano de Internet: ${nomePlano}
        \nServiço adicional: ${nomeAdicional}
        \nValor Total: R$${valorTotal.toFixed(2)}`;
    }
});

formulario.addEventListener("reset", function () {
    resultado.textContent = "";
});