function ejercicio7() {
  let n = parseInt(prompt("Ingresa cuántos números de la serie quieres ver:"));

  if (isNaN(n) || n <= 0) {
    alert("Por favor ingresa un número entero positivo.");
    return;
  }

  let serie = [];
  let cantidad = 1;  // Cuántas veces se repite cada grupo
  let valor = 0;     // Empieza con 0

  while (serie.length < n) {
    // Agregamos "cantidad" veces el valor actual
    for (let i = 0; i < cantidad; i++) {
      if (serie.length < n) {
        serie.push(valor);
      }
    }
    cantidad++;        // Cada grupo crece en 1
    valor = 1 - valor; // Alterna entre 0 y 1
  }

  alert("Los primeros " + n + " números de la serie son:\n" + serie.join(", "));
}