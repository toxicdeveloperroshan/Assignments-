/* ---------- 1. To-Do List Manager ---------- */
let tasks = [];

function addTask() {
  let input = document.getElementById("taskInput");
  let text = input.value.trim();
  if (text === "") return;
  tasks.push(text);
  input.value = "";
  showTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  showTasks();
}

function clearTasks() {
  tasks = [];
  showTasks();
}

function showTasks() {
  let list = document.getElementById("taskList");
  list.innerHTML = "";
  for (let i = 0; i < tasks.length; i++) {
    let li = document.createElement("li");
    li.textContent = tasks[i] + " ";
    let btn = document.createElement("button");
    btn.textContent = "Delete";
    btn.onclick = function () { deleteTask(i); };
    li.appendChild(btn);
    list.appendChild(li);
  }
}

/* ---------- 2. Student Marks Calculator ---------- */
let marks = [];

function addMark() {
  let input = document.getElementById("markInput");
  let msg = document.getElementById("markMessage");
  let value = parseFloat(input.value);
  if (isNaN(value) || value < 0 || value > 100) {
    msg.textContent = "Please enter a mark between 0 and 100.";
    return;
  }
  marks.push(value);
  input.value = "";
  msg.textContent = "Marks added: " + marks.join(", ");
}

function calculateMarks() {
  let msg = document.getElementById("markMessage");
  let box = document.getElementById("markResult");
  if (marks.length === 0) {
    msg.textContent = "Please add some marks first.";
    return;
  }
  let total = 0;
  let highest = marks[0];
  let lowest = marks[0];
  for (let i = 0; i < marks.length; i++) {
    total += marks[i];
    if (marks[i] > highest) highest = marks[i];
    if (marks[i] < lowest) lowest = marks[i];
  }
  let average = total / marks.length;
  box.innerHTML = "Total Marks: " + total + "<br>" +
                  "Average Marks: " + average.toFixed(2) + "<br>" +
                  "Highest Mark: " + highest + "<br>" +
                  "Lowest Mark: " + lowest;
}

function resetMarks() {
  marks = [];
  document.getElementById("markInput").value = "";
  document.getElementById("markMessage").textContent = "";
  document.getElementById("markResult").textContent = "No marks added yet.";
}

/* ---------- 3. Search in an Array ---------- */
let cars = ["Audi", "BMW", "Honda", "Toyota", "Suzuki", "Hyundai", "Ford", "Tesla"];

function showCars(foundIndex) {
  let box = document.getElementById("searchArray");
  box.innerHTML = "";
  for (let i = 0; i < cars.length; i++) {
    let span = document.createElement("span");
    span.className = i === foundIndex ? "chip found" : "chip";
    span.textContent = cars[i];
    box.appendChild(span);
  }
}

function searchItem() {
  let text = document.getElementById("searchInput").value.trim().toLowerCase();
  let msg = document.getElementById("searchMessage");
  let foundIndex = -1;
  for (let i = 0; i < cars.length; i++) {
    if (cars[i].toLowerCase() === text) {
      foundIndex = i;
      break;
    }
  }
  showCars(foundIndex);
  msg.textContent = foundIndex === -1 ? "No matches found" : cars[foundIndex] + " found at position " + (foundIndex + 1);
}

/* ---------- 4. Filter Even and Odd Numbers ---------- */
let numbers = [];

function showChips(id, list) {
  let box = document.getElementById(id);
  box.innerHTML = "";
  for (let i = 0; i < list.length; i++) {
    let span = document.createElement("span");
    span.className = "chip";
    span.textContent = list[i];
    box.appendChild(span);
  }
}

function addNumber() {
  let input = document.getElementById("numInput");
  let error = document.getElementById("numError");
  let text = input.value.trim();
  let value = Number(text);
  if (text === "" || !Number.isInteger(value)) {
    error.textContent = "Please enter a valid whole number.";
    return;
  }
  error.textContent = "";
  numbers.push(value);
  input.value = "";
  showChips("allNumbers", numbers);
}

function showEven() {
  let even = [];
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) even.push(numbers[i]);
  }
  showChips("evenNumbers", even);
}

function showOdd() {
  let odd = [];
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 !== 0) odd.push(numbers[i]);
  }
  showChips("oddNumbers", odd);
}

function clearNumbers() {
  numbers = [];
  document.getElementById("numError").textContent = "";
  showChips("allNumbers", []);
  showChips("evenNumbers", []);
  showChips("oddNumbers", []);
}

/* ---------- 5. Sort Names Alphabetically ---------- */
let names = [];

function showNames() {
  let list = document.getElementById("nameList");
  list.innerHTML = "";
  for (let i = 0; i < names.length; i++) {
    let li = document.createElement("li");
    li.textContent = names[i];
    list.appendChild(li);
  }
}

function addName() {
  let input = document.getElementById("nameInput");
  let name = input.value.trim();
  if (name === "") return;
  names.push(name);
  input.value = "";
  showNames();
}

function sortNames() {
  names.sort(function (a, b) { return a.localeCompare(b); });
  showNames();
}

function resetNames() {
  names = [];
  showNames();
}

/* Press Enter in an input box to add */
document.getElementById("taskInput").addEventListener("keydown", function (e) { if (e.key === "Enter") addTask(); });
document.getElementById("markInput").addEventListener("keydown", function (e) { if (e.key === "Enter") addMark(); });
document.getElementById("searchInput").addEventListener("keydown", function (e) { if (e.key === "Enter") searchItem(); });
document.getElementById("numInput").addEventListener("keydown", function (e) { if (e.key === "Enter") addNumber(); });
document.getElementById("nameInput").addEventListener("keydown", function (e) { if (e.key === "Enter") addName(); });

showCars(-1);
