const prompt=require("prompt-sync")();
let str=prompt("enter a string:");
let reversedStr=str.split("").reverse().join("");
if (str === reversedStr) {
    console.log(str, "is a palindrome");
} else {
    console.log(str, "is not a palindrome");
}          

