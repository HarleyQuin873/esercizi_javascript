// // Programma per verificare se un numero è palindromo

// // Legge un numero da input
// let num = parseInt(prompt("Enter a positive number:"));
// let n = num;
// let rev = 0;

// while (num !== 0) {
//   let digit = num % 10;
//   rev = (rev * 10) + digit;
//   num = Math.floor(num / 10);
// }

// console.log("The reverse of the number is:", rev);

// if (n === rev) {
//   console.log("The number is a palindrome.");
// } else {
//   console.log("The number is not a palindrome.");
// }





// Programma per verificare se un numero è palindromo (versione Node.js)

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter a positive number: ", (input) => {
  let num = parseInt(input);
  let n = num;
  let rev = 0;

  while (num !== 0) {
    let digit = num % 10;
    rev = (rev * 10) + digit;
    num = Math.floor(num / 10);
  }

  console.log("The reverse of the number is:", rev);

  if (n === rev) {
    console.log("The number is a palindrome.");
  } else {
    console.log("The number is not a palindrome.");
  }

  rl.close();
});
