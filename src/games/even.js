import readlineSync from "readline-sync";
import greet from "../cli.js";

const ROUNDS_COUNT = 3;

const isEven = (number) => number % 2 === 0;

const getRandomNumber = () => Math.floor(Math.random() * 100) + 1;

const playEven = () => {
  const name = greet();
  console.log('Responde "yes" si el número es par, de lo contrario responde "no".');

  for (let round = 0; round < ROUNDS_COUNT; round += 1) {
    const number = getRandomNumber();
    console.log(`Pregunta: ${number}`);
    const answer = readlineSync.question("Tu respuesta: ");
    const correctAnswer = isEven(number) ? "yes" : "no";

    if (answer !== correctAnswer) {
      console.log(
        `'${answer}' es una respuesta incorrecta :(. La respuesta correcta era '${correctAnswer}'.`,
      );
      console.log(`¡Intentémoslo de nuevo, ${name}!`);
      return;
    }
    console.log("¡Correcto!");
  }

  console.log(`¡Felicidades, ${name}!`);
};

export default playEven;
