 //for loop 
//when you know the count you can go for for loop


/* syntax
for (initialization; condition; iteration) {


} */

console.log("For Loop:\n ")
for (let i = 1; i < 7; i++) {
    console.log(i);
}


//while loop => when we are not sure about the condition or no of 
//iteraton, we can go with while loop

/* syntax
while (condition) {

} */

console.log("While Loop:\n ")
let i =0
while(i<=10){
console.log(i);
i++
}


//do while =>execute the block of code at least once, then continues repeating
//as long as the condition is true


/* syntax
do {

} while (condition); */
console.log("Do while Loop:\n ")
let pin
do{
pin = 1234 //user enters the pin
console.log('Please enter your ATM PIN');

}while(pin !== 1234) (1234!==1234)


console.log('pin accepted. welcome!');