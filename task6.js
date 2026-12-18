// Refer to Task 6 in your Instructions to complete this task
// Tarea 6: guardar la secuencia en un arreglo
const prompt = require("prompt-sync")();
const cantidad = Number(prompt("¿Cuántas líneas quieres generar? "));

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

    if (salida === "") {
      resultado.push(i);
    } else {
      resultado.push(salida);
    }
  }

  console.log(resultado);
} 
