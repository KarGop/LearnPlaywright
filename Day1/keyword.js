/* alt+shift+A -> comment multiple lines of code
var , let and const -> keywords used to declare a variable
 */

//var=> allows both redeclaration and reassignment

var course = 'Selenium' //declaration
var course = 'playwright' //redeclaration / reinitalization in asingle statement

console.log(course); //playwright
console.log(typeof course);

course = 'Gen AI' //reassignment  => updating the new value is also allwed in var

console.log(course);

//let =>allows reassignment but redeclaration is not allowed

let weeks = 4

//let weeks = 8//(redeclaration is not allowed)

weeks = 10 //reassignment is allowed

console.log(weeks);
console.log(typeof weeks);

//const

const price = 10000

//const price = 20000(redeclaration is not allowed)
price = 50000 //(reassignment is not allowed)
//TypeError: Assignment to constant variable.
console.log(price);