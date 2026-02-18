const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter a number: ", (input) => {
  let num = parseInt(input);

  if (isNaN(num)) {
    console.log("Please enter a valid number!");
  } else if (num % 2 === 0) {
    console.log(`${num} is even.`);
  } else {
    console.log(`${num} is odd.`);
  }

  rl.close();
});
