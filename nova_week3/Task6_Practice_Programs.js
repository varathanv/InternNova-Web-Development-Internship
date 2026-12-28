
// Task 6: JavaScript Practice Programs

// 1. Data Types Demonstration

console.log("1. Data Types Demonstration");

let studentName = "John";
let marks = 85;
let isPassed = true;
let address;

console.log("Student Name:", studentName);
console.log("Name Data Type:", typeof studentName);

console.log("Marks:", marks);
console.log("Marks Data Type:", typeof marks);

console.log("Passed:", isPassed);
console.log("Passed Data Type:", typeof isPassed);

console.log("Address:", address);
console.log("Address Data Type:", typeof address);


// 2. Find the Square of a Number

console.log("\n2. Square of a Number");

let number = 5;
let square = number * number;

console.log("Square of", number, "is:", square);


// 3. Check Whether a Number is Positive, Negative or Zero

console.log("\n3. Positive, Negative or Zero");

let value = -10;

if (value > 0) {
    console.log("Positive Number");
} else if (value < 0) {
    console.log("Negative Number");
} else {
    console.log("Zero");
}


// 4. Check Whether a Number is Even or Odd

console.log("\n4. Even or Odd");

let num = 15;

if (num % 2 == 0) {
    console.log("Even Number");
} else {
    console.log("Odd Number");
}


// 5. Find the Sum of First 10 Natural Numbers

console.log("\n5. Sum of Natural Numbers");

let sum = 0;

for (let i = 1; i <= 10; i++) {
    sum = sum + i;
}

console.log("Sum of First 10 Natural Numbers:", sum);


// 6. Find the Greatest of Three Numbers

console.log("\n6. Greatest of Three Numbers");

let a = 25;
let b = 40;
let c = 15;

if (a >= b && a >= c) {
    console.log("Greatest Number:", a);
} else if (b >= a && b >= c) {
    console.log("Greatest Number:", b);
} else {
    console.log("Greatest Number:", c);
}


console.log("\nTask 6 Completed!");
