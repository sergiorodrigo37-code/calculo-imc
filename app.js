const btn = document.getElementById("btn");
const resultado = document.getElementById("resultado")

function CalcularIMC(inputId) {
    const campo = document.getElementById(inputId);
    const texto = campo.value.trim();

    if (texto === "") return null

    const valor = Number(texto);

    if (Number.isNaN(valor)) return null;

    return valor;
}

btn.addEventListener("click", () => {
  const peso = CalcularIMC("peso");
  const altura = CalcularIMC("altura");

  if (peso === null || altura === null) {
    resultado.className = "resultado erro";
    resultado.textContent = "Preencha todos os campos corretamente.";

    return;
 } else {
    resultado.className = "resultado";
 }

 if (peso <= 0 || altura <= 0 ) {
    resultado.textContent = "Valores devem ser preenchidos corretamente";
    return;
 }

 const imc = peso / (altura * altura);

 let nivel;

 if (imc < 18.5) {
    nivel = "Abaixo do peso";
  } else if (imc < 24.9) {
    nivel = "Peso normal";
  } else if (imc < 29.9) {
    nivel = "Sobrepeso";
  } else {
    nivel = "Obesidade";
  }

    resultado.innerHTML = `Seu IMC é: ${imc}<br>Nível: ${nivel}`;
});