
// Task 5: JavaScript Loops

// 1. For Loop - Print numbers from 1 to 10

console.log("1. Numbers from 1 to 10");

for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// 2. Print Even Numbers

console.log("\n2. Even Numbers from 1 to 20");

for (let i = 1; i <= 20; i++) {
    if (i % 2 == 0) {
        console.log(i);
    }
}

// 3. Print Odd Numbers

console.log("\n3. Odd Numbers from 1 to 20");

for (let i = 1; i <= 20; i++) {
    if (i % 2 != 0) {
        console.log(i);
    }
}

// 4. Multiplication Table

let number = 5;

console.log("\n4. Multiplication Table of", number);

for (let i = 1; i <= 10; i++) {
    console.log(number, "x", i, "=", number * i);
}

// 5. Sum of First 10 Natural Numbers

let sum = 0;

for (let i = 1; i <= 10; i++) {
    sum = sum + i;
}

console.log("\n5. Sum of First 10 Natural Numbers:", sum);

// 6. While Loop - Print numbers from 1 to 5

console.log("\n6. While Loop");

let count = 1;

while (count <= 5) {
    console.log(count);
    count++;
}

// 7. Do While Loop - Print numbers from 1 to 5

console.log("\n7. Do While Loop");

let value = 1;

do {
    console.log(value);
    value++;
} while (value <= 5);

// 8. Reverse Numbers from 10 to 1

console.log("\n8. Reverse Numbers");

for (let i = 10; i >= 1; i--) {
    console.log(i);
}

console.log("\nTask 5 Completed!");
