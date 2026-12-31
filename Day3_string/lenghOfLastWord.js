/* Given a string s consisting of words and spaces, 
return the length of the last word in the string. */

function findLastWordLen(str) {
    console.log(`Actual string: ${str}`)
    let arr = str.trim().split(" ") //Split the string into an array of words.
    console.log(arr)
    let lastWord = arr[arr.length - 1]
    console.log(`Last word in a given string : ${lastWord}`)
    console.log(`Length of last word in given string is : ${lastWord.length}`)
}

findLastWordLen("Hello World") //5
findLastWordLen(" fly me to the moon ")  //4

/* Note:
trim() does not modify the original string. It returns a new trimmed string.
 So, even after calling str.trim(), your original str still contains leading and trailing spaces.
  */