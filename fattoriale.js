const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter a positive integer: ", (input) => {
  let n = parseInt(input);
  let fact = 1;

  if (n < 0) {
    console.log("Error!");
  } else {
    for (let i = 1; i <= n; i++) {
      fact *= i;
    }
    console.log(`Factorial of ${n} = ${fact}`);
  }

  rl.close();
});
