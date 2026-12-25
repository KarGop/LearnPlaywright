/* Write a JavaScript function named `isOddOrEven` that takes an integer as input and 
returns `Odd` if the number is odd and `"Even"` if the number is even. */
let result
function isOddOrEven(n){
    if(n%2===0){
        result = "even"
    } else
       result = "odd"
return result
}

console.log(isOddOrEven(100)) //even
console.log(isOddOrEven(175)) //odd