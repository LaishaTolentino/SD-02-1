// Refer to Task 7 in your Instructions to complete this task

// Tarea 7: reemplazar primos impares por palabras nuevas
const prompt = require("prompt-sync")();
const cantidad = Number(prompt("¿Cuántas líneas quieres generar? "));

function esPrimo(n) {
  if (n < 2) {
    return false;
  }
  for (let d = 2; d * d <= n; d++) {
    if (n % d === 0) {
      return false;
    }
  }
  return true;
}

// Mis palabras para primos más grandes (puedes cambiarlas)
const palabrasPrimos = {
  11: "Bang",
  13: "Zap",
  17: "Pop",
  19: "Ding",
  23: "Boom",
};

if (!Number.isInteger(cantidad) || cantidad < 1) {
  console.log("Ingresa un número entero mayor que 0");
} else {
  const resultado = [];

  for (let i = 1; i <= cantidad; i++) {
    let salida = "";

    if (i % 3 === 0) {
      salida = salida + "Fizz";
    }
    if (i % 5 === 0) {
      salida = salida + "Buzz";
    }
    if (i % 7 === 0) {
      salida = salida + "Woof";
    }

    if (salida !== "") {
      resultado.push(salida);
    } else if (i % 2 !== 0 && esPrimo(i)) {
      resultado.push(palabrasPrimos[i] || "Primo");
    } else {
      resultado.push(i);
    }
  }

  console.log(resultado);
}
