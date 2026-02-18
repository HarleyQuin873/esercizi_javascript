function getMinOperations(arr){
    const n = arr.lenght;
    const MAX_BITS = 31; // arr[i] < 1e9

    let totalOps = 0;

    for (let b=0; b<MAX_BITS; b++){
        let ones = 0;

        for(let x of arr){
            if((x>> b) & 1){
                ones++;
            }
        }
        const zeros = n - ones;
        totalOps += Math.min(ones, zeros);
    }
    return totalOps;
}

// console.log(getMinOperations([5, 5]));        // → 0
// console.log(getMinOperations([7, 6, 10, 11])); // → 6

// --- INPUT PARSING ROBUSTO ---
// legge tutto dallo stdin (funziona sia con input multilinea che single-line)
const fs = require('fs');
const inputRaw = fs.readFileSync(0, 'utf8');

if (!inputRaw || inputRaw.trim() === '') {
    console.error('Nessun input rilevato. Fornisci i numeri via stdin.');
    process.exit(1);
}

const tokens = inputRaw.trim().split(/\s+/); // split su qualsiasi whitespace, evita stringhe vuote
// Possiamo avere due formati comuni:
// A) primo token = n, poi n numeri
// B) solo i numeri (senza n)
let arr = [];
if (tokens.length === 0) {
    console.error('Input vuoto dopo il trim.');
    process.exit(1);
}

// prova a interpretare il primo token come n
const maybeN = parseInt(tokens[0], 10);
if (!Number.isNaN(maybeN) && tokens.length >= maybeN + 1) {
    // formato con n
    const n = maybeN;
    arr = tokens.slice(1, 1 + n).map(t => Number(t));
} else {
    // formato senza n (tutti token sono i numeri)
    arr = tokens.map(t => Number(t));
}

// pulizia: rimuovi eventuali token NaN (ma avverti)
const badIndex = arr.findIndex(x => Number.isNaN(x));
if (badIndex !== -1) {
    console.error(`Errore: input contiene valori non-numerici (NaN) vicino all'indice ${badIndex}:`, tokens[badIndex]);
    process.exit(1);
}

// se arr è vuoto, errore
if (arr.length === 0) {
    console.error('Errore: array vuoto dopo parsing.');
    process.exit(1);
}

console.log('tokens:', tokens);
console.log('arr parsed:', arr);
console.log('element types:', arr.map(a => typeof a));
// esegui la funzione e stampa risultato
const result = getMinOperations(arr);
console.log(result);