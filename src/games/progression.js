import readlineSync from "readline-sync";
import greet from "../cli.js";

const ROUNDS_COUNT = 3;
const PROGRESSION_LENGTH = 10;

const getRandomNumber = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const generateProgression = (start, step, length) => {
  const progression = [];
  for (let index = 0; index < length; index += 1) {
    progression.push(start + index * step);
  }
  return progression;
};

const playProgression = () => {
  const name = greet();
  console.log("¿Qué número falta en la progresión?");

  for (let round = 0; round < ROUNDS_COUNT; round += 1) {
    const start = getRandomNumber(1, 20);
    const step = getRandomNumber(2, 8);
    const progression = generateProgression(start, step, PROGRESSION_LENGTH);
    const hiddenIndex = getRandomNumber(0, PROGRESSION_LENGTH - 1);
    const correctAnswer = String(progression[hiddenIndex]);

    const question = progression.map((number, index) => (index === hiddenIndex ? ".." : number));

    console.log(`Pregunta: ${question.join(" ")}`);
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

export default playProgression;
