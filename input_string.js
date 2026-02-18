const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter the sentence with spaces:\n", (s) => {
  console.log(s);
  rl.close();
});
