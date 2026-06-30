function ejercicio6() {
  let frase = document.getElementById("fraseVocales").value.toLowerCase();
  let resultado = document.getElementById("resultadoVocales");

  if (frase === "") {
    resultado.textContent = "Por favor escribe una frase.";
    return;
  }

  let contadorVocales = { a: 0, e: 0, i: 0, o: 0, u: 0 };
  let totalVocales = 0;

  for (let i = 0; i < frase.length; i++) {
    let letra = frase[i];
    if (contadorVocales.hasOwnProperty(letra)) {
      contadorVocales[letra]++;
      totalVocales++;
    }
  }

  resultado.innerHTML =
    "Total de vocales: " + totalVocales + "<br>" +
    "a: " + contadorVocales.a + " | " +
    "e: " + contadorVocales.e + " | " +
    "i: " + contadorVocales.i + " | " +
    "o: " + contadorVocales.o + " | " +
    "u: " + contadorVocales.u;
}