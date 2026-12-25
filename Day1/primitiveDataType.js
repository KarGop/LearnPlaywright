/* Datatypes-> specify the types of data the variable is holding
primitive datatypes : A primitive is a basic data type that holds a single immutable value and is 
not an object.

number
string
boolean
undefined
null
bigint
*/

//string - represented using '', "", ``(the key above your tab key - backticks)
var firstName = "Karthika";
console.log("String with Double quotes: ", firstName);
console.log(typeof firstName);
var companyName = 'Citi';
console.log("String with single quotes: ", companyName);
console.log(typeof companyName);
var city = `Chennai`;
console.log("String with single quotes: ", city);
console.log(typeof city);

//number => whole number, float,decimal
var phoneNumber = 123456780;
console.log("Number dataType: ",phoneNumber);
console.log(typeof phoneNumber);

//boolean -> either it can be true or false
var isAutomation = true;
console.log("Boolean dataType: ",isAutomation);
console.log(typeof isAutomation);

//undefined => undefined means a value has not been assigned yet and may be assigned later at runtime
var hasPlaywright;
console.log("Undefined dataType: ",hasPlaywright);
console.log(typeof hasPlaywright);

//null => null means the value is intentionally set to no value or empty
var test = null;
console.log("Null dataType: ",test);
console.log(typeof test); //Historical bug is there

//bigint => bigint is used to store very large number beyond js's number limit
/* 
JavaScript number safe range is from -(2^53 - 1) to (2^53 - 1)
-9007199254740991 to 9007199254740991 

• BigInt is used for very large integers
• Add n at the end of the number to create BigInt
• Cannot mix Number and BigInt directly in operations

*/

var transactionId = 1234562345678876544n
console.log("BigInt dataType: ",transactionId);
console.log(typeof transactionId);
