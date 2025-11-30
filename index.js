// 1) Convert "123" to number + add 7
// ===============================
let q1 = Number("123") + 7;
console.log("Q1:", q1); 



// 2) Check if value is falsy → return "Invalid"
// ===============================
function checkFalsy(value) {
  return value ? value : "Invalid";
}
console.log("Q2:", checkFalsy(0)); 




// 3) Print 1–10, skipping evens
// ===============================
let oddNumbers = [];
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) continue;
  oddNumbers.push(i);
}
console.log("Q3:", oddNumbers.join(", ")); 



// 4) Filter even numbers
// ===============================
let arrQ4 = [1, 2, 3, 4, 5];
let evensQ4 = arrQ4.filter(n => n % 2 === 0);
console.log("Q4:", evensQ4); 



// 5) Merge two arrays using spread
// ===============================
let mergedQ5 = [...[1,2,3], ...[4,5,6]];
console.log("Q5:", mergedQ5); 



// 6) Switch statement for day of week
// ===============================
function getDay(num) {
  switch(num) {
    case 1: return "Sunday";
    case 2: return "Monday";
    case 3: return "Tuesday";
    case 4: return "Wednesday";
    case 5: return "Thursday";
    case 6: return "Friday";
    case 7: return "Saturday";
    default: return "Invalid";
  }
}
console.log("Q6:", getDay(2)); 



// 7) Array of string lengths (map)
// ===============================
let arrQ7 = ["a", "ab", "abc"];
let lengthsQ7 = arrQ7.map(str => str.length);
console.log("Q7:", lengthsQ7); 



// 8) Check if divisible by 3 and 5
// ===============================
function checkDivisible(n) {
  if (n % 3 === 0 && n % 5 === 0) return "Divisible by both";
  return "Not divisible";
}
console.log("Q8:", checkDivisible(15)); 



// 9) Arrow function → square a number
// ===============================
const squareQ9 = n => n * n;
console.log("Q9:", squareQ9(5)); 



// 10) Destructure object → formatted string
// ===============================
function describe({name, age}) {
  return `${name} is ${age} years old`;
}
console.log("Q10:", describe({name: "John", age: 25})); 




// 11) Function with multiple parameters → sum
// ===============================
function sumQ11(...nums) {
  return nums.reduce((a,b) => a + b, 0);
}
console.log("Q11:", sumQ11(1,2,3,4,5)); 




// 12) Promise that resolves after 3 seconds
// ===============================
function delayedQ12() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Success"), 3000);
  });
}
delayedQ12().then(res => console.log("Q12:", res)); 



// 13) Find largest number in array
// ===============================
function largestQ13(arr) {
  return Math.max(...arr);
}
console.log("Q13:", largestQ13([1,3,7,2,4])); 



// 14) Return only keys of object
// ===============================
function getKeysQ14(obj) {
  return Object.keys(obj);
}
console.log("Q14:", getKeysQ14({name:"John", age:30})); 



// ===============================
// 15) Split string into array of words
// ===============================
function splitWordsQ15(str) {
  return str.split(" ");
}
console.log("Q15:", splitWordsQ15("The quick brown fox")); 
//=============================================================
//=============================================================
//=============part2===========================================

// 1. Difference between forEach and for...of

// forEach: Works only on arrays, you cannot use break or continue.
// Good for simple looping.

// for...of: Works on arrays, strings, and other iterables.
// You can use break and continue.
// Good when you need more control.

// 2. What is hoisting and the Temporal Dead Zone (TDZ)?

// Hoisting: JavaScript moves variable and function declarations to the top before running the code.

// Example:

// console.log(a); // undefined
// var a = 5;


// TDZ: Happens with let and const.
// They are hoisted but cannot be used before their line.

// console.log(b); // error
// let b = 10;

// 3. Difference between == and ===

// == compares values and allows type change.
// Example: 5 == "5" → true

// === compares value and type.
// Example: 5 === "5" → false

// Use === for safer comparisons.

// 4. How try-catch works and why used in async

// try: Code that might cause an error.

// catch: Runs if an error happens.

// try {
//   doSomething();
// } catch (e) {
//   console.log("Error happened");
// }


// In async code (like fetching data), errors are common, so try-catch stops the program from crashing.

// 5. Type conversion vs coercion

// Conversion (explicit): You change the type manually.

// Number("5");  // 5


// Coercion (implicit): JavaScript changes types automatically.

// "5" * 2; // 10
// "5" + 2; // "52"
