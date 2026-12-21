import readlineSync from "readline-sync";

const greet = () => {
  console.log("¡Bienvenido a Brain Games!");
  const name = readlineSync.question("¿Cuál es tu nombre? ");
  console.log(`¡Hola, ${name}!`);
  return name;
};

export default greet;
