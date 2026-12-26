// Write JS code to reverse the string (Testleaf)

let str="Testleaf"
console.log(`Actual String: ${str}`)
//console.log(str.length)  //lenght is not a function, it is a property of string object
let reverseStr =""
for(let i=str.length-1;i>=0;i--){
  reverseStr += str.charAt(i)
}
console.log(`Reversed String (using loop): ${reverseStr}`) //faeltseT

//Method 2: Using built-in methods
//Covert string to array using split method, then reverse the array using reverse method and finally join the array to string using join method

console.log(`Reversed String (using split): ${str.split("").reverse().join("")}`) 
