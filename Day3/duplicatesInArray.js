// Write the JS program to print duplicates in an array.

let num = [56, 78, 90, 23, 90, 76, 43, 56]
console.log(`Actual Array:`, num)
let duplicateArr = []
for (i = 0; i < num.length; i++) {
    for (j = i + 1; j < num.length; j++) {
        if (num[i] === num[j]) {
            duplicateArr.push(num[i])
        }
    }
}
console.log('Duplicates array :', duplicateArr)