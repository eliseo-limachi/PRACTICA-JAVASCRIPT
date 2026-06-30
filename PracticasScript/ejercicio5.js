function ejercicio5() {
  let numeroSecreto = Math.floor(Math.random() * 10) + 1; // Número entre 1 y 10
  let intento;
  let acerto = false;

  alert("He pensado un número entre 1 y 10. ¡Intenta adivinarlo!");

  while (!acerto) {
    intento = parseInt(prompt("¿Qué número crees que es? (1-10):"));

    if (isNaN(intento)) {
      alert("Por favor ingresa un número válido.");
      continue;
    }

    if (intento === numeroSecreto) {
      alert("¡Felicidades! Adivinaste el número: " + numeroSecreto);
      acerto = true; // Termina el bucle
    } else if (intento > numeroSecreto) {
      alert("Muy alto. Intenta de nuevo.");
    } else {
      alert("Muy bajo. Intenta de nuevo.");
    }
  }
}