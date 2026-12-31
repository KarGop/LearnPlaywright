/* 
1 Use push() to add elements into an array
2 Use pop() to remove the last element
3 Use shift() to remove the first element
4 Use unshift() to add an element at the beginning
5 Use includes() to check whether an element exists
6 Use indexOf() to find the position of an element
7 Use join() to convert array into string
8 Use reverse() to reverse the array
9 Use sort() to sort the array */

let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9]
console.log(`Actual array : ${arr}`)
console.log(`Array length : ${arr.length}`)
console.log(arr.push(15))  //Will retrn New array length
console.log(`Array aftr push : ${arr}`)
console.log(arr.pop())  //Removed element
console.log(`Array aftr pop : ${arr}`)
console.log(arr.shift())  // Removed element
console.log(`Array aftr shift: ${arr}`)
console.log(arr.unshift(-1)) //New array length
console.log(`Array aftr unshift  : ${arr}`)
console.log(arr.includes(5))
console.log(arr.indexOf(6))
console.log(`Reversed array  : ${arr.reverse()}`)
console.log(`Sorted array  : ${arr.sort()}`)

let fruits = ["Banana", "Orange", "Apple", "Mango", "Kiwi", "Avacado", "lemon"];
console.log(fruits.join())