/* ===============================
1. City Name Program
=============================== */
var city = prompt("Enter your city name:");
if (city === "Karachi") {
    document.write("Welcome to city of lights<br><br>");
}

/* ===============================
2. Gender Program
=============================== */
var gender = prompt("Enter your gender (male/female):");
if (gender === "male") {
    document.write("Good Morning Sir<br><br>");
} else if (gender === "female") {
    document.write("Good Morning Ma'am<br><br>");
}

/* ===============================
3. Traffic Signal Program
=============================== */
var signal = prompt("Enter traffic signal color (red/yellow/green):");
if (signal === "red") {
    document.write("Must Stop<br><br>");
} else if (signal === "yellow") {
    document.write("Ready to move<br><br>");
} else if (signal === "green") {
    document.write("Move now<br><br>");
}

/* ===============================
4. Fuel Check Program
=============================== */
var fuel = prompt("Enter remaining fuel in litres:");
if (fuel < 0.25) {
    document.write("Please refill the fuel in your car<br><br>");
}

/* ===============================
5. Conditional Alerts
=============================== */

// a
var a = 4;
if (++a === 5) {
    alert("Given condition for variable a is true");
}

// b
var b = 82;
if (b++ === 83) {
    alert("Given condition for variable b is true");
}

// c
var c = 12;
if (c++ === 13) {
    alert("Condition 1 is true");
}
if (c === 13) {
    alert("Condition 2 is true");
}
if (++c < 14) {
    alert("Condition 3 is true");
}
if (c === 14) {
    alert("Condition 4 is true");
}

// d
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === materialCost + laborCost) {
    alert("The cost equals");
}

// e
if (true) {
    alert("True");
}
if (false) {
    alert("False");
}

// f
if ("car" < "cat") {
    alert("Car is smaller than cat");
}

/* ===============================
6. Marks Sheet Program
=============================== */
var totalMarks = 300;
var sub1 = +prompt("Enter marks of subject 1:");
var sub2 = +prompt("Enter marks of subject 2:");
var sub3 = +prompt("Enter marks of subject 3:");

var obtained = sub1 + sub2 + sub3;
var percentage = (obtained / totalMarks) * 100;

var grade, remarks;

if (percentage >= 80) {
    grade = "A-one";
    remarks = "Excellent";
} else if (percentage >= 70) {
    grade = "A";
    remarks = "Good";
} else if (percentage >= 60) {
    grade = "B";
    remarks = "You need to improve";
} else {
    grade = "Fail";
    remarks = "Sorry";
}

document.write("<h3>Marks Sheet</h3>");
document.write("Total marks: " + totalMarks + "<br>");
document.write("Marks obtained: " + obtained + "<br>");
document.write("Percentage: " + percentage + "%<br>");
document.write("Grade: " + grade + "<br>");
document.write("Remarks: " + remarks + "<br><br>");

/* ===============================
7. Guess Game
=============================== */
var secretNumber = 5;
var guess = +prompt("Guess the secret number (1 to 10):");

if (guess === secretNumber) {
    document.write("Bingo! Correct answer<br><br>");
} else if (guess + 1 === secretNumber) {
    document.write("Close enough to the correct answer<br><br>");
}

/* ===============================
8. Divisible by 3 Program
=============================== */
var num = +prompt("Enter a number:");
if (num % 3 === 0) {
    document.write("The number is divisible by 3<br>");
} else {
    document.write("The number is not divisible by 3<br>");
}

let number = Number(prompt("Enter a number:"));

if (number % 2 === 0) {
  alert("The number is Even");
} else {
  alert("The number is Odd");
}
let T = Number(prompt("Enter temperature:"));

if (T > 40) {
  alert("It is too hot outside.");
} else if (T > 30) {
  alert("The weather today is Normal.");
} else if (T > 20) {
  alert("Today's Weather is cool.");
} else if (T > 10) {
  alert("OMG! Today's weather is so Cool.");
}
let num1 = Number(prompt("Enter first number:"));
let num2 = Number(prompt("Enter second number:"));
let operation = prompt("Enter operation (+, -, *, /, %):");
let result;

if (operation === "+") {
  result = num1 + num2;
} else if (operation === "-") {
  result = num1 - num2;
} else if (operation === "*") {
  result = num1 * num2;
} else if (operation === "/") {
  result = num1 / num2;
} else if (operation === "%") {
  result = num1 % num2;
} else {
  alert("Invalid operation");
}

alert("Result: " + result);
