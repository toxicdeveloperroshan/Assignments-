// Every function builds the pattern as text and returns it.
// run() reads n from the input box and shows the result on the page.

function run(patternFunction) {
  let n = parseInt(document.getElementById("n").value);
  if (isNaN(n) || n < 1) {
    document.getElementById("result").textContent = "Please enter a number 1 or more.";
    return;
  }
  document.getElementById("result").textContent = patternFunction(n);
}

// Task 1: Square of asterisks
function printSquare(n) {
  let output = "";
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= n; j++) {
      output += "* ";
    }
    output += "\n";
  }
  return output;
}

// Task 2: Right-angled triangle
function printTriangle(n) {
  let output = "";
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= i; j++) {
      output += "* ";
    }
    output += "\n";
  }
  return output;
}

// Task 3: Inverted right-angled triangle
function printInvertedTriangle(n) {
  let output = "";
  for (let i = n; i >= 1; i--) {
    for (let j = 1; j <= i; j++) {
      output += "* ";
    }
    output += "\n";
  }
  return output;
}

// Task 4: Pyramid
function printPyramid(n) {
  let output = "";
  for (let i = 1; i <= n; i++) {
    for (let s = 1; s <= n - i; s++) {
      output += " ";
    }
    for (let j = 1; j <= i; j++) {
      output += "* ";
    }
    output += "\n";
  }
  return output;
}

// Task 5: Diamond (height 2n-1)
function printDiamond(n) {
  let output = printPyramid(n);
  for (let i = n - 1; i >= 1; i--) {
    for (let s = 1; s <= n - i; s++) {
      output += " ";
    }
    for (let j = 1; j <= i; j++) {
      output += "* ";
    }
    output += "\n";
  }
  return output;
}

// Task 6: Number pyramid (each row has its row number)
function printNumberPyramid(n) {
  let output = "";
  for (let i = 1; i <= n; i++) {
    for (let s = 1; s <= n - i; s++) {
      output += " ";
    }
    for (let j = 1; j <= 2 * i - 1; j++) {
      output += i;
    }
    output += "\n";
  }
  return output;
}

// Task 7: Pascal's triangle
function printPascalsTriangle(n) {
  let output = "";
  for (let row = 0; row < n; row++) {
    for (let s = 1; s < n - row; s++) {
      output += " ";
    }
    let value = 1;
    for (let j = 0; j <= row; j++) {
      output += value + " ";
      value = (value * (row - j)) / (j + 1);
    }
    output += "\n";
  }
  return output;
}

// Task 8: Hollow square
function printHollowSquare(n) {
  let output = "";
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= n; j++) {
      if (i === 1 || i === n || j === 1 || j === n) {
        output += "* ";
      } else {
        output += "  ";
      }
    }
    output += "\n";
  }
  return output;
}

// Task 9: Hourglass
function printHourglass(n) {
  let output = "";
  // upper half (widest row first)
  for (let i = 1; i <= n; i++) {
    for (let s = 1; s < i; s++) {
      output += " ";
    }
    for (let j = 1; j <= 2 * (n - i) + 1; j++) {
      output += "*";
    }
    output += "\n";
  }
  // lower half (without repeating the middle row)
  for (let i = n - 1; i >= 1; i--) {
    for (let s = 1; s < i; s++) {
      output += " ";
    }
    for (let j = 1; j <= 2 * (n - i) + 1; j++) {
      output += "*";
    }
    output += "\n";
  }
  return output;
}

// Task 10: Zig-zag (the star moves up and down between row 1 and row n)
function printZigZag(n) {
  let output = "";
  let period = n > 1 ? 2 * (n - 1) : 1;
  let width = 2 * period + 1;
  for (let row = 0; row < n; row++) {
    for (let col = 0; col < width; col++) {
      let position = col % period;
      let wave = position <= n - 1 ? position : period - position;
      output += wave === row ? "*" : " ";
    }
    output += "\n";
  }
  return output;
}
