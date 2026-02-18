const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Funzione per verificare se un numero è primo
function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

// Chiedi all'utente un numero
rl.question("Enter a positive integer: ", (input) => {
  let num = parseInt(input);

  if (num < 2) {
    console.log("No prime numbers found.");
  } else {
    console.log(`Prime numbers up to ${num}:`);
    for (let i = 2; i <= num; i++) {
      if (isPrime(i)) {
        console.log(i);
      }
    }
  }

  rl.close();
});
