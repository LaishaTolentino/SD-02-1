// Refer to Task 4 in your Instructions to complete this task

// Tarea 4: Fizz, Buzz y Woof
for (let i = 1; i <= 105; i++) {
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
    console.log(i);
  } else {
    console.log(salida);
  }
}
