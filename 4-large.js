const prompt=require("prompt-sync")();
let num1=parseInt(prompt("enter first number:"));
let num2=parseInt(prompt("enter second number:"));
let num3=parseInt(prompt("enter third number:"));

if (num1 > num2 && num1 > num3) {
    console.log(num1, "is the largest");
} else if (num2 > num3) {
    console.log(num2, "is the largest");
} else {
    console.log(num3, "is the largest");
}