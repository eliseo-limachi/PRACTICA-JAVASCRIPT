function ejercicio1() {
  let n = parseInt(prompt("Ingresa cuántos números de Fibonacci quieres ver:"));

  // Validamos que el dato ingresado sea un número válido y positivo
  if (isNaN(n) || n <= 0) {
    alert("Por favor ingresa un número entero positivo.");
    return;
  }

  let fibonacci = [];
  let a = 0, b = 1;

  for (let i = 0; i < n; i++) {
    fibonacci.push(a);
    // Guardamos el siguiente valor en una variable temporal
    let siguiente = a + b;
    a = b;
    b = siguiente;
  }

  alert("Los primeros " + n + " números de Fibonacci son:\n" + fibonacci.join(", "));
}