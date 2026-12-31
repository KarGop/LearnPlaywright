//If the given string and reverse string are the same, it is a palindrome

let str = "racecar";
let reversed = "";

for (let i = str.length-1; i >= 0; i--) {
    reversed += str[i];
}
// console.log(reversed)
if (str === reversed) {
    console.log("Palindrome");
} else {
    console.log("Not a Palindrome");
}

/* output:
Palindrome */

//Method:2
let str1 = "Playwright";
let reversed1 = str1.split("").reverse().join("");

console.log(str1 === reversed1 ? "Palindrome" : "Not a Palindrome");

/* output:
Not a Palindrome */