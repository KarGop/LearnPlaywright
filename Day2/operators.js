//Airthmetic operators


//addition
console.log(12+13);
//sub
console.log(15-5);
//multiplication
console.log(2*3);
//division => returns the quotient
console.log(10/2); //quotient = 5
//modulus => return the reminder
console.log(10%3); //remainder = 1


//Assignment operators -  used to assign or update values in variables


let a = 10
//console.log(a+=5); //a= a+5 10+5 = 15


console.log(a-=10); //a=a-10 15-10=5


console.log(a*=2); //a=a*2 //5*2=10


console.log(a/=4); //a=a/4 10/4 =2.5


//comparision operators


//loose equality(==)=>compares only the value
//coercion =>type conversion will happen


console.log(2=='2');//true(2==2)
let b ='5'
console.log(Number(b));


console.log(2=="false");//false(2==0)
console.log(false==1);//0==1
console.log(true==1); //true


//strict equality (===) =>compare both the value and datatype
console.log(2==='2');
console.log(null===undefined);


//logical operator AND(&&)


let x = 2
let y = 6


console.log(x>y && y>x); //false && true =>false
console.log(x<y && y>x); //true && true =>true
//OR(||)
console.log(x>y || y>x); //false || true =>true
console.log(x<y && y>x);


//Not(!)
console.log(!(x>y)); //!false => true


//unary operator => works on single operand

//increment => increments the value by 1


let z = 5
//post increment
console.log(z++); //5
console.log(z); //6


//pre increment
console.log(++z); //7
console.log(z);//7


//decrement => decrement the value by 1
//pre decrement (--z)


console.log(--z);
//post decrement(z--)
console.log(z--);
console.log(z);