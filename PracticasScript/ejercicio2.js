document.getElementById("formPrimo").addEventListener("submit", function (evento) {
  evento.preventDefault(); // Evita que la página se recargue al enviar el formulario

  let valor = document.getElementById("numeroPrimo").value;
  let numero = parseInt(valor);
  let resultado = document.getElementById("resultadoPrimo");

  if (isNaN(numero) || numero < 0) {
    resultado.textContent = "Por favor ingresa un número entero válido.";
    return;
  }

  let esPrimo = esNumeroPrimo(numero);

  if (esPrimo) {
    resultado.textContent = numero + " es un número PRIMO.";
  } else {
    resultado.textContent = numero + " NO es un número primo.";
  }
});

// Función auxiliar que determina si un número es primo
function esNumeroPrimo(numero) {
  if (numero < 2) return false; // 0 y 1 no son primos

  for (let i = 2; i <= Math.sqrt(numero); i++) {
    if (numero % i === 0) {
      return false; // Si es divisible por algún número, no es primo
    }
  }
  return true;
}