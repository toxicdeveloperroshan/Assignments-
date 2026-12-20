// Helper functions
function getText() {
  let text = document.getElementById("inputpara").value;
  if (text === "") {
    showResult("Please enter some text first.");
    return null;
  }
  return text;
}

function showResult(message) {
  document.getElementById("result").textContent = message;
}

// 1. Count vowels
function countVowels() {
  let str = getText();
  if (str === null) return;
  let count = 0;
  let vowels = "aeiouAEIOU";
  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i])) {
      count++;
    }
  }
  showResult("Number of vowels: " + count);
}

// 2. Count consonants
function countConsonants() {
  let str = getText();
  if (str === null) return;
  let count = 0;
  let vowels = "aeiouAEIOU";
  for (let i = 0; i < str.length; i++) {
    let ch = str[i].toLowerCase();
    if (ch >= "a" && ch <= "z" && !vowels.includes(ch)) {
      count++;
    }
  }
  showResult("Number of consonants: " + count);
}

// 3. Count spaces
function countSpaces() {
  let str = getText();
  if (str === null) return;
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] === " ") {
      count++;
    }
  }
  showResult("Number of spaces: " + count);
}

// 4. Count new lines
function countLines() {
  let str = getText();
  if (str === null) return;
  let lines = str.split("\n");
  showResult("Number of lines: " + lines.length);
}

// 5. Convert to lower case
function toLower() {
  let str = getText();
  if (str === null) return;
  showResult(str.toLowerCase());
}

// 6. Capitalise (first letter of the string in upper case)
function toCapitalize() {
  let str = getText();
  if (str === null) return;
  showResult(str[0].toUpperCase() + str.slice(1).toLowerCase());
}

// 7. Title case (first letter of every word in upper case)
function titleCase() {
  let str = getText();
  if (str === null) return;
  let result = "";
  let capitalizeNext = true;
  for (let i = 0; i < str.length; i++) {
    if (str[i] === " " || str[i] === "\n") {
      result += str[i];
      capitalizeNext = true;
    } else if (capitalizeNext) {
      result += str[i].toUpperCase();
      capitalizeNext = false;
    } else {
      result += str[i].toLowerCase();
    }
  }
  showResult(result);
}

// 8. Check palindrome
function checkPalindrome() {
  let str = getText();
  if (str === null) return;
  let lower = str.toLowerCase();
  let reversed = "";
  for (let i = lower.length - 1; i >= 0; i--) {
    reversed += lower[i];
  }
  if (lower === reversed) {
    showResult('"' + str + '" is a palindrome.');
  } else {
    showResult('"' + str + '" is not a palindrome.');
  }
}

// 9. Extract first word
function firstWord() {
  let str = getText();
  if (str === null) return;
  str = str.trim();
  let word = "";
  for (let i = 0; i < str.length; i++) {
    if (str[i] === " " || str[i] === "\n") break;
    word += str[i];
  }
  showResult("First word: " + word);
}

// 10. Replace spaces with hyphens
function replaceSpaces() {
  let str = getText();
  if (str === null) return;
  let result = "";
  for (let i = 0; i < str.length; i++) {
    result += str[i] === " " ? "-" : str[i];
  }
  showResult(result);
}

// 11. Reverse the characters (without built-in reverse)
function reverseChars() {
  let str = getText();
  if (str === null) return;
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  showResult(reversed);
}

// 12. Sort the words
function sortWords() {
  let str = getText();
  if (str === null) return;
  let words = str.trim().split(/\s+/);
  words.sort();
  showResult(words.join(" "));
}

// 13. Sort the string (characters in order)
function sortString() {
  let str = getText();
  if (str === null) return;
  let chars = str.replace(/\s/g, "").split("");
  chars.sort();
  showResult(chars.join(""));
}

// 14. Reverse the sentence, words stay the same
function reverseSentence() {
  let str = getText();
  if (str === null) return;
  let words = str.trim().split(/\s+/);
  let result = "";
  for (let i = words.length - 1; i >= 0; i--) {
    result += words[i];
    if (i > 0) result += " ";
  }
  result = result[0].toUpperCase() + result.slice(1);
  showResult(result);
}

// 15. Split into an array of words
function splitWords() {
  let str = getText();
  if (str === null) return;
  let words = str.trim().split(/\s+/);
  showResult("[" + words.map(function (w) { return '"' + w + '"'; }).join(", ") + "]");
}

// 16. Count occurrences of a specific character
function countChar() {
  let str = getText();
  if (str === null) return;
  let ch = prompt("Which character do you want to count?");
  if (ch === null || ch === "") return;
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] === ch[0]) {
      count++;
    }
  }
  showResult('"' + ch[0] + '" appears ' + count + " time(s).");
}

// 17. Remove non-alphanumeric characters
function removeSpecial() {
  let str = getText();
  if (str === null) return;
  let result = "";
  for (let i = 0; i < str.length; i++) {
    let c = str[i];
    if ((c >= "a" && c <= "z") || (c >= "A" && c <= "Z") || (c >= "0" && c <= "9")) {
      result += c;
    }
  }
  showResult(result);
}

// 18. Check if string starts and ends with the same character
function startEndSame() {
  let str = getText();
  if (str === null) return;
  if (str[0] === str[str.length - 1]) {
    showResult("Yes, it starts and ends with the same character: " + str[0]);
  } else {
    showResult("No, it starts with " + str[0] + " and ends with " + str[str.length - 1]);
  }
}
