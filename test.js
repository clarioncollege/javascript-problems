const {
  isPalindrome,
  mostFrequent,
  removeDuplicates,
  longestWord,
  countVowels,
  findMissing,
  groupByType,
  validatePassword,
} = require("./problems");

console.log("1. Palindrome:", isPalindrome("racecar"), "=> Expected:", true);

console.log(
  "2. Most Frequent:",
  mostFrequent([1, 2, 2, 3, 3, 3]),
  "=> Expected:",
  3
);

console.log(
  "4. Remove Duplicates:",
  removeDuplicates("success"),
  "=> Expected:",
  "suces"
);

console.log(
  "5. Longest Word:",
  longestWord("JavaScript is awesome"),
  "=> Expected:",
  "JavaScript"
);

console.log("7. Count Vowels:", countVowels("AEIOUabc"), "=> Expected:", 6);

console.log("8. Missing Number:", findMissing([1, 2, 3, 5]), "=> Expected:", 4);

console.log(
  "9. Group By Type:",
  groupByType([
    { name: "apple", type: "fruit" },
    { name: "cabbage", type: "vegetable" },
    { name: "banana", type: "fruit" },
  ]),
  "=> Expected:",
  { fruit: ["apple", "banana"], vegetable: ["cabbage"] }
);

console.log(
  "10. Password Validation:",
  validatePassword("StrongPass1"),
  "=> Expected:",
  true
);
