function duplicate(a, b, c) {
  a *= 2;
  b *= 2;
  c *= 2;
  return [a, b, c]; // restituisce i valori modificati
}

let x = 2, y = 4, z = 5;

[x, y, z] = duplicate(x, y, z);

console.log(x, y, z);
