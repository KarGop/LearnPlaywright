/* Create a JavaScript function that determines if a number is positive, negative, or zero 
and returns a corresponding string indicating the type. */

function checkNumberType(n)
{
    if(n===0){
        result ="Number type is zero"
    } else if(n>0) {
        result ="Number type is Positive"
    } else if(n<0){
        result ="Number type is Negative"
    }
    return result
}

console.log(checkNumberType(-25)) //Negative
console.log(checkNumberType(95)) //Positive
console.log(checkNumberType(0))  //Zero