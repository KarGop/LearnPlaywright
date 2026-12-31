//special type of object used to store multiple values in a single variable

let arr = [1, 2];

//push() - Add element at end
arr.push(3);
console.log(arr); // [1,2,3]

//pop() - Remove last element
arr.pop();
console.log(arr); // [1,2]

//unshift() - Add element at beginning
arr.unshift(0);
console.log(arr); // [0,1,2]

//shift() - Remove first element
arr.shift();
console.log(arr); // [1,2]

//includes() - Check value exists
console.log(arr.includes(2)); // true

//indexOf() - Find index
console.log(arr.indexOf(2)); // 1

//lastIndexOf() - Find last occurrence
let arr1 = [10, 20, 10];
console.log(arr1.lastIndexOf(10)); // 2

//join() - Convert array to string
let arr2 = ["Java", "Script"];
console.log(arr2.join("-")); // Java-Script

//reverse() - Reverse array
let arr3 = [1, 2, 3];
console.log(arr3.reverse()); // [3,2,1]

//sort() - Sort array
let arr4 = [5, 1, 3];
console.log(arr4.sort()); // [1,3,5]

//slice() - Extract portion
let arr5 = [10, 20, 30, 40];
console.log(arr5.slice(1, 3)); // [20,30]

//splice() - Add/Remove elements
let arr6 = [10, 20, 30];
arr6.splice(1, 1);
console.log(arr6); // [10,30]

// concat() - Merge arrays
let a = [1, 2];
let b = [3, 4];
console.log(a.concat(b)); // [1,2,3,4]

// toString() - Array to string
let arr7 = [1, 2, 3];
console.log(arr7.toString()); // 1,2,3

// Array.isArray() - Check array
let arr8 = [100, 200, 300];
console.log(Array.isArray(arr8)); // true


//sorting
let numberArray = [10, 8, 9, 7];
numberArray.sort((a, b) => a - b);
console.log(numberArray);   // [ 7, 8, 9, 10 ]


let employees = [
    { name: "Arun", age: 25, salary: 30000 },
    { name: "Priya", age: 30, salary: 50000 },
    { name: "John", age: 28, salary: 40000 },
    { name: "Divya", age: 32, salary: 60000 }
];

/* find() – Find the first matching element
- Returns only the first element that satisfies the condition.
- Returns undefined if no match is found.
- Does not modify the original array. */
let resultName = employees.find(emp => emp.name === "Priya");
console.log(resultName);   // { name: 'Priya', age: 30, salary: 50000 }


/* filter() – Find all matching elements
- Returns all elements that satisfy the condition.
- Returns a new array.
- Returns an empty array if no match is found.
- Does not modify the original array. */
let resultSalary = employees.filter(emp => emp.salary > 40000);
console.log(resultSalary);
/*Output:
 [
  { name: 'Priya', age: 30, salary: 50000 },
  { name: 'Divya', age: 32, salary: 60000 }
] */

/* map() – Transform each element
- Executes a function for every element.
- Returns a new array containing the transformed values.
- Does not modify the original array. */
let result = employees.map(emp => emp.name);  //Get only emp names
console.log(result);  //  [ 'Arun', 'Priya', 'John', 'Divya' ]

/* reduce() – Convert array into a single result
- Processes all elements.
- Accumulates them into one final value.
- Can return a number, string, object, array, etc.
- Does not modify the original array. */
let numbersSamp = [10, 20, 30, 40];
let result3 = numbersSamp.reduce((total, num) => {
    return total + num;
}, 0);
console.log(result3); //100