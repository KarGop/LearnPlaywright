/* hoisting is JS default behaviour of moving variables and 
function declaration to the top of their scope before the code is executed */

//var is hoisted and if you access it before initalized, JS return undefined

console.log(x);

var x = 10
console.log(x);

//let is hoisted but cannot be accessed before initialization,
//reference error, hoisting takes place but throws reference error

console.log(y); //ReferenceError: Cannot access 'y' before initialization

let y = 20

/* const-> Hoisted but not initialized → accessing before declaration gives ReferenceError (TDZ)

TDZ(Temporal dead zone)-> The time period between hoisting and initialization of a variable, where
it cannot be accessed. */

//console.log(z); //ReferenceError: Cannot access 'z' before initialization

const z = 30
