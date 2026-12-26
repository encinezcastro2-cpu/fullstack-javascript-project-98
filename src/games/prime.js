import readlineSync from "readline-sync";
import greet from "../cli.js";

const ROUNDS_COUNT = 3;

const getRandomNumber = () => Math.floor(Math.random() * 100) + 1;

const isPrime = (number) => {
  if (number < 2) {
    return false;
  }
  for (let divisor = 2; divisor * divisor <= number; divisor += 1) {
    if (number % divisor === 0) {
      return false;
    }
  }
  return true;
};

const playPrime = () => {
  const name = greet();
  console.log('Responde "yes" si el número dado es primo. De lo contrario, responde "no".');

  for (let round = 0; round < ROUNDS_COUNT; round += 1) {
    const number = getRandomNumber();
    const correctAnswer = isPrime(number) ? "yes" : "no";

    console.log(`Pregunta: ${number}`);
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

export default playPrime;
