let x = 7;

// In JavaScript non esistono i puntatori,
// ma possiamo simulare un "riferimento" con un oggetto
let ref = { value: x };

// "p" rappresenta un riferimento all’oggetto che contiene x
let p = ref;

console.log(p.value);
