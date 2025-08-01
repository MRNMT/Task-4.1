// Exercise 1: Rounding Numbers
const num1 = 4.789;
const num2 = 12.345;
const num3 = -8.5;

console.log("1.1:", Math.round(num1));   // → 5
console.log("1.2:", Math.floor(num2));   // → 12
console.log("1.3:", Math.ceil(num3));    // → -8

// Exercise 2: Min and Max
const numberSet = [14, 2, -5, 101, 35, 8];

console.log("2.1:", Math.max(...numberSet)); // → 101
console.log("2.2:", Math.min(...numberSet)); // → -5

// Exercise 3: Powers and Square Roots
const base = 5;
const exponent = 3;
const numberForSqrt = 64;

console.log("3.1:", Math.pow(base, exponent));  // → 125
console.log("3.2:", Math.sqrt(numberForSqrt));  // → 8

// Exercise 4: Random Numbers
console.log("4.1:", Math.random()); // random decimal between 0 and 1

const randomInt = Math.floor(Math.random() * 10) + 1;
console.log("4.2:", randomInt); // random int between 1 and 10

// Exercise 5: Circle Calculations
const radius = 7;
const area = Math.PI * Math.pow(radius, 2);
console.log("5.1:", area);                // → ~153.938
console.log("5.2:", area.toFixed(2));     // → "153.94"
