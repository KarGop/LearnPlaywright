//scope defines where a variable is accessible in your code

//global scope can be accessed anywhere
let genderType = 'female'
function printGender(){
 let colour = "Brown"
 if(genderType.startsWith('fe')){
    var age=30 //var is function scope 
    colour = "Pink"
    console.log(colour) //Pink
 }
 console.log(age) //30
}
printGender()
 console.log(genderType) // female