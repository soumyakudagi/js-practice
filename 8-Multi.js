const prompt = require("prompt-sync")();

let number = parseInt(prompt("Enter a number to multiply: "));

console.log("Multiplication Table of", number);

for (let i = 1; i <= 10; i++) {
    console.log(number + " x " + i + " = " + (number * i));
}
