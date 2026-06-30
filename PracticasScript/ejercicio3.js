
function ejercicio3() {
  let sumaPares = 0;
  let sumaImpares = 0;
  let numero;

  while (true) {
    numero = parseInt(prompt("Ingresa un número (ingresa 0 para terminar):"));

    if (isNaN(numero)) {
      alert("Eso no es un número válido, intenta de nuevo.");
      continue;
    }

    if (numero === 0) {
      break; // Termina el bucle cuando el usuario ingresa 0
    }

    if (numero % 2 === 0) {
      sumaPares += numero;
    } else {
      sumaImpares += numero;
    }
  }

  alert("Suma de números pares: " + sumaPares + "\nSuma de números impares: " + sumaImpares);
}