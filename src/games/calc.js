import readlineSync from "readline-sync";
import greet from "../cli.js";

const ROUNDS_COUNT = 3;

const getRandomNumber = () => Math.floor(Math.random() * 50) + 1;

const getRandomOperator = () => {
  const operators = ["+", "-", "*"];
  return operators[Math.floor(Math.random() * operators.length)];
};

const calculate = (a, b, operator) => {
  switch (operator) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    default:
      throw new Error(`Operador desconocido: ${operator}`);
  }
};

const playCalc = () => {
  const name = greet();
  console.log("¿Cuál es el resultado de la expresión?");

  for (let round = 0; round < ROUNDS_COUNT; round += 1) {
    const a = getRandomNumber();
    const b = getRandomNumber();
    const operator = getRandomOperator();
    const correctAnswer = String(calculate(a, b, operator));

    console.log(`Pregunta: ${a} ${operator} ${b}`);
    const answer = readlineSync.question("Tu respuesta: ");

    if (answer !== correctAnswer) {
      console.log(
        `'${answer}' es una respuesta incorrecta ;(. La respuesta correcta era '${correctAnswer}'.`,
      );
      console.log(`¡Intentémoslo de nuevo, ${name}!`);
      return;
    }
    console.log("¡Correcto!");
  }

  console.log(`¡Felicidades, ${name}!`);
};

export default playCalc;
