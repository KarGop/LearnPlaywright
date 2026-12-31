//An anagram is when you mix up the letters of a word to make a new one, using all the letters.
function isAnagram(str1, str2) {

    if (str1.length == str2.length) {
        str1 = str1.trim().toLowerCase()
        str2 = str2.trim().toLowerCase()

        // Convert strings into arrays and sort
        let arr1 = str1.split("").sort();
        let arr2 = str2.split("").sort();

        // Convert arrays back to strings
        let result1 = arr1.join("");
        let result2 = arr2.join("");

        // Compare both strings
        if (result1 === result2) {
            console.log(`${str1} and ${str2} are Anagrams`);
        } else {
            console.log(`${str1} and ${str2} are not Anagrams`);
        }
    }
    else {
        console.log(`${str1} and ${str2} are not Anagrams`);
    }
}

isAnagram('listen', 'silent')
isAnagram("hello", "world");
isAnagram('heart', 'earth')