import readlineSync from "readline-sync";
import greet from "../cli.js";

const ROUNDS_COUNT = 3;

const getRandomNumber = () => Math.floor(Math.random() * 100) + 1;

const getGcd = (a, b) => {
  if (b === 0) {
    return a;
  }
  return getGcd(b, a % b);
};

const playGcd = () => {
  const name = greet();
  console.log("Encuentra el máximo común divisor de los números dados.");

  for (let round = 0; round < ROUNDS_COUNT; round += 1) {
    const a = getRandomNumber();
    const b = getRandomNumber();
    const correctAnswer = String(getGcd(a, b));

    console.log(`Pregunta: ${a} ${b}`);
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

export default playGcd;
