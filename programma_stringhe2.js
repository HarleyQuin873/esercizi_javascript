const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter a string: ", (input) => {
  let str = input.trim();

  // 1️⃣ Conta le consonanti
  function countConsonants(s) {
    const consonants = s.match(/[bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ]/g);
    return consonants ? consonants.length : 0;
  }

  // 2️⃣ Conta il numero di parole
  function countWords(s) {
    return s.split(/\s+/).filter(word => word.length > 0).length;
  }

  // 3️⃣ Trasforma la stringa in camelCase
  function toCamelCase(s) {
    return s
      .toLowerCase()
      .split(/\s+/)
      .map((word, index) => index === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1))
      .join("");
  }

  // 4️⃣ Trova il carattere più frequente
  function mostFrequentChar(s) {
    let freq = {};
    let maxChar = "";
    let maxCount = 0;

    for (let char of s.replace(/\s+/g, "")) { // ignora spazi
      freq[char] = (freq[char] || 0) + 1;
      if (freq[char] > maxCount) {
        maxCount = freq[char];
        maxChar = char;
      }
    }

    return maxChar;
  }

  console.log("\nResults:");
  console.log(`Original string: "${str}"`);
  console.log(`Number of consonants: ${countConsonants(str)}`);
  console.log(`Number of words: ${countWords(str)}`);
  console.log(`CamelCase: "${toCamelCase(str)}"`);
  console.log(`Most frequent character (ignoring spaces): "${mostFrequentChar(str)}"`);

  rl.close();
});
