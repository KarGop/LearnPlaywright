/* Assignment Details:
Write a JavaScript program to find the total sum of all numbers present in an array.
 */

let arr = [15, 25, 35, 45, 55, 0]
console.log(`Actual array: ${arr}`)
let sum = 0;
for (let i = 0; i <= arr.length - 1; i++) {
    sum += arr[i]
}
console.log(`Sum of all the numbers given in the array: ${sum}`) //175