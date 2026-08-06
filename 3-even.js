const prompt=require("prompt-sync")();
let n=parseInt(prompt("enter a num to check if its even/odd"));
if (n % 2 === 0) {
    console.log(n,"is even");
}
else{
    console.log(n,"is odd");
}