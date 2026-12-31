//length starts from 1,2,,3...
//In JavaScript, strings start at index 0. This is called zero-based indexing).

let str = "JavaScript Programming";

console.log(str.length);             // 22  length is a property not a method

let apiStatus = "201 Created";
console.log(apiStatus.includes("201")); // true
console.log(apiStatus.includes("404")); // false

console.log(str.startsWith("Java")); // true
console.log(str.endsWith("ing"));    // true
console.log(str.indexOf("a"));       // 1
console.log(str.lastIndexOf("a"));   // 16

/* Notes slice:
start index is included and end index is not included(optional)
start index is greater than end index  it give empty string ""
negative index is allowed

index => 0,1,2,....
negative index =>t: -1, h : -2, g: -3 ....
*/
let course = 'playwright'
console.log(course.slice(2, 5)); //ayw
console.log(course.slice(4, -2)); //wrig
console.log(course.slice(5, 2)); //""
console.log(course.slice(3, 13)); //ywright

let orderId = 'ORD12345'
let id = orderId.slice(3)
console.log(id); //12345

let filename1 = "document.pdf";    // length = 12
let ext1 = filename1.slice(9, 12); //You want last 3 chars → start at index `12 - 3 = 9`
console.log(ext1);  // pdf

//Negative index
let filename = "document.pdf";
let ext = filename.slice(-3);
console.log(ext); // pdf

let card = "1234 5678 9876 5432";
let masked = "XXXX XXXX XXXX " + card.slice(-4);
console.log(masked); //XXXX XXXX XXXX 5432


//substring() - Return the part of the given string from the start index to the end index.
let course1 = 'playwright'
console.log(course1.substring(2, 5))//ayw
//When start inde is > end, automatically swaps it behaves like(2,5)
console.log(course1.substring(5, 2));  //ayw
//treats negative index as 0
console.log(course1.substring(-2, 5));  // playw
console.log(course1.substring(2, 13));  //aywright

console.log(str.charAt(6));  //r

console.log(str.toUpperCase());      // JAVASCRIPT PROGRAMMING
console.log(str.toLowerCase());      // javascript programming

let userInput = "   All is well   ";
console.log(userInput.trim());      // "All is well"
console.log(userInput.trimStart()); // removes leading spaces  // All is well   
console.log(userInput.trimEnd());   // removes trailing spaces  //   All is well

console.log(str.replace("Java", "Type")); // TypeScript Programming
let str1 = "test test test";
console.log(str1.replace("test", "run"));     // replaces first only   //run test test
console.log(str1.replaceAll("test", "run"));  // replaces all          //run run run

console.log("Hello".concat(" World"));  //Hello World

let sentence = "I love Playwright";
console.log(sentence.split(" ")); // ["I", "love", "Playwright"]

console.log("Welcome".repeat(3));  //WelcomeWelcomeWelcome
console.log("5".padStart(3, "0"));  //005
console.log("5".padEnd(3, "0"));   //500
//Return a Unicode normalization form of a given input string
console.log("é".normalize());  // é
console.log("Hello".toWellFormed()); //Hello
console.log("Hello".isWellFormed());  //true

/* .search() works like .indexOf(), except it takes a Regular Expression (RegEx) instead of 
a plain string. It returns the zero-based index of the first match, or -1 if nothing matches. */
console.log("Hello".search(/ll/))    //2

/*  finds all matches and returns them as a simple array of matched strings. (If no match is found, it returns null */
console.log(str.match(/a/g))    //[ 'a', 'a', 'a' ]

//Find all numbers
let str2 = "I have 10 apples, 20 oranges and 30 bananas";
let numbers = str2.matchAll(/\d+/g);
for (let match of numbers) {
    console.log(match[0], match.index);
}

/* Output:
10 7
20 18
30 33
 */

console.log("A".charCodeAt(0)); //65
console.log("A".codePointAt(0)); //65
console.log(String.fromCharCode(65)) //A
console.log(String.fromCodePoint(128512)) //😀