
// Task 4: Conditional Statements

// 1. Check Positive, Negative or Zero

let number = -5;

console.log("1. Positive, Negative or Zero");

if (number > 0) {
    console.log("Positive Number");
} else if (number < 0) {
    console.log("Negative Number");
} else {
    console.log("Zero");
}


// 2. Check Even or Odd

let value = 10;

console.log("\n2. Even or Odd");

if (value % 2 == 0) {
    console.log("Even Number");
} else {
    console.log("Odd Number");
}


// 3. Age Eligibility

let age = 20;

console.log("\n3. Age Eligibility");

if (age >= 18) {
    console.log("Eligible");
} else {
    console.log("Not Eligible");
}


// 4. Greatest of Two Numbers

let a = 25;
let b = 15;

console.log("\n4. Greatest of Two Numbers");

if (a > b) {
    console.log("Greatest Number:", a);
} else if (b > a) {
    console.log("Greatest Number:", b);
} else {
    console.log("Both Numbers are Equal");
}


// 5. Greatest of Three Numbers

let x = 30;
let y = 45;
let z = 20;

console.log("\n5. Greatest of Three Numbers");

if (x >= y && x >= z) {
    console.log("Greatest Number:", x);
} else if (y >= x && y >= z) {
    console.log("Greatest Number:", y);
} else {
    console.log("Greatest Number:", z);
}


// 6. Grade Calculation

let marks = 85;

console.log("\n6. Grade Calculation");

if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 80) {
    console.log("Grade B");
} else if (marks >= 70) {
    console.log("Grade C");
} else if (marks >= 50) {
    console.log("Grade D");
} else {
    console.log("Fail");
}


// 7. Nested If Statement

let username = "admin";
let password = 1234;

console.log("\n7. Nested If Statement");

if (username == "admin") {
    if (password == 1234) {
        console.log("Login Successful");
    } else {
        console.log("Incorrect Password");
    }
} else {
    console.log("Incorrect Username");
}


console.log("\nTask 4 Completed!");
