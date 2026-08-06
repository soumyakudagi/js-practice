const prompt=require('prompt-sync')();
let str=prompt("enter a string to reverse");
let reversedStr=str.split("").reverse().join("");
console.log("reversed string is:",reversedStr);