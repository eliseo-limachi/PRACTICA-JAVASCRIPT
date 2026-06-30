function ejercicio4() {
  let n = parseInt(prompt("Ingresa un número para calcular su factorial:"));

  // Validamos que el dato sea un número válido y positivo
  if (isNaN(n) || n < 0) {
    alert("Por favor ingresa un número entero positivo (0 o mayor).");
    return;
  }

  let factorial = 1;

  for (let i = 1; i <= n; i++) {
    factorial = factorial * i; // Multiplicamos acumulando el resultado
  }

  alert("El factorial de " + n + " es: " + factorial);
}