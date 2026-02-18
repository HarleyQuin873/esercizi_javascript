const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter a string: ", (input) => {
  let str = input.trim();

  // 1️⃣ Conta il numero di vocali
  function countVowels(s) {
    return (s.match(/[aeiouAEIOU]/g) || []).length;
  }

  // 2️⃣ Inverti la stringa
  function reverseString(s) {
    return s.split("").reverse().join("");
  }

  // 3️⃣ Verifica se la stringa è palindroma
  function isPalindrome(s) {
    let cleanStr = s.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
    return cleanStr === cleanStr.split("").reverse().join("");
  }

  // 4️⃣ Rimuovi spazi extra
  function removeExtraSpaces(s) {
    return s.replace(/\s+/g, " ").trim();
  }

  console.log("\nResults:");
  console.log(`Original string: "${str}"`);
  console.log(`Number of vowels: ${countVowels(str)}`);
  console.log(`Reversed string: "${reverseString(str)}"`);
  console.log(`Is palindrome: ${isPalindrome(str) ? "Yes" : "No"}`);
  console.log(`Without extra spaces: "${removeExtraSpaces(str)}"`);

  rl.close();
});
