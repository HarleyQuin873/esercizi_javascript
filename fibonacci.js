const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter the number of terms for the Fibonacci series: ", (input) => {
  let n = parseInt(input);

  if (isNaN(n) || n <= 0) {
    console.log("Please enter a positive integer.");
  } else {
    let fib = [];

    // Primo termine
    if (n >= 1) fib.push(0);
    // Secondo termine
    if (n >= 2) fib.push(1);

    for (let i = 2; i < n; i++) {
      fib.push(fib[i - 1] + fib[i - 2]);
    }

    console.log(`Fibonacci series with ${n} terms:`);
    console.log(fib.join(", "));
  }

  rl.close();
});
