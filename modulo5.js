let i = 0;
let x = 0;

do {
  if (i % 5 === 0) {
    console.log(x);
    x++;
  }
  i++;
} while (i < 10);

console.log(x);
