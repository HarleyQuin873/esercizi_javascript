// function frequency(num, k) {
//   let c = 0;
//   while (num > 0) {
//     if (num % 10 === k) {
//       c++;
//     }
//     num = Math.floor(num / 10); // divisione intera
//   }
//   return c;
// }

// let num = 1332422523;
// let k = 2;

// console.log(frequency(num, k));












function frequency(num, k) {
  let c = 0;
  while (num > 0) {
    if (num % 10 === k) {
      c++;
    }
    num = Math.floor(num / 10); // divisione intera
  }
  return c;
}

let num = 1332422523;
let k = 2;

console.log(frequency(num, k)); // <-- questa riga è fondamentale

