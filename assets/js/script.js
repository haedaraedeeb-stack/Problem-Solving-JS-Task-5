// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"


function Reverse(word) {
    let result = "";
    for (let i = 0; i < word.length; i++) {
        result += word[word.length - 1 - i];
    }
    return result;
}
console.log(Reverse("javascript"))


// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false


function Palindrome(word) {
    for (let i = 0; i < word.length; i++) {
        if (word[i] !== word[word.length - 1 - i]) {
            return false;
        }
    }
    return true;
}

console.log(Palindrome("madam"))
console.log(Palindrome("hello"))


// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.

// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9


function maxNumber(arr = []) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i]
        }
    }
    return max;
}

console.log(maxNumber([1, 5, 3, 9, 2]))


// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120


function Factorial(number) {
    let result = 1;
    for (let i = number; i >= 1; i--) {
        result *= i
    }
    return result;
}
console.log(Factorial(5))


// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)


function primeCheck(num) {
    if (num <= 1) return false
    for (let i = 2; i < num ; i++) {
        if (num % i === 0) return false
    }
    return true
}

console.log(primeCheck(7))
console.log(primeCheck(10))
console.log(primeCheck(-1))
console.log(primeCheck(2))
console.log(primeCheck(9))
console.log(primeCheck(4))




// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]

// function uniqueArr(arr = []) {
//     let array = []
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] === arr[i+1]) {
//             continue;
//         }
//         array += arr[i]
//     }
//     return array;
// }

// console.log(uniqueArr([1, 2, 2, 3, 3, 4, 4, 5]))

function uniqueArr(arr = []) {
    let uniArray = []
    for (let i = 0; i < arr.length; i++) {
        let element = arr[i]
        let exist = false
        for (let j = 0; j < uniArray.length; j++) {
            if (uniArray[j] === element) {
                exist = true
                break;
            }
        }
        if (!exist) {
            uniArray[uniArray.length] = element
        }
    }
    return uniArray;
}

console.log(uniqueArr([1, 2, 2, 3, 3, 4, 4, 5]))
console.log(uniqueArr([1, 2, 1]))


// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55


function missingNumber(arr) {
    let expected = 0
    for (let i = 1; i <= 100; i++) {
        expected += i
    }
    let actual = 0
    for (let i = 0; i < arr.length; i++) {
        actual += arr[i]
    }
    return expected - actual
}

console.log(missingNumber
    ([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25,
        26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54,
        56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75,
        76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95,
        96, 97, 98, 99, 100]));




// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"


function capitalizeWords(sentence) {
    let result = ""
    for (let i = 0; i < sentence.length; i++) {
        if (i === 0 || sentence[i - 1] === " ") {
            result += sentence[i].toUpperCase()
        } else {
            result += sentence[i]
        }
    }
    return result
}

console.log(capitalizeWords("welcome to our world"))


// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).

// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false

function anagramCheck(sen1, sen2) {
    if (sen1.length !== sen2.length) return false
    let remaining = sen2
    for (let i = 0; i < sen1.length; i++) {
        let found = false
        let newRemaining = ""
        for (let j = 0; j < remaining.length; j++) {
            if (!found && remaining[j] === sen1[i]) {
                found = true
            } else {
                newRemaining += remaining[j]
            }
        }
        if (!found) return false
        remaining = newRemaining
    }
    return true
}

console.log(anagramCheck("listen", "silent"))
console.log(anagramCheck("hello", "world"))
console.log(anagramCheck("hi", "haedara"))
console.log(anagramCheck("abb", "aab"))


// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]

function chunkArray(array = [], size) {
    let result = [];
    if (size <= 0) return [];
    for (let i = 0; i < array.length; i += size) {
        let chunk = [];
        for (let j = i; j < i + size && j < array.length; j++) {
            chunk[chunk.length] = array[j];
        }
        result[result.length] = chunk;
    }
    return result;
}

console.log(chunkArray([1, 2, 3, 4, 5, 6, 7, 8], 3))
console.log(chunkArray([1, 2], 3))


// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]

function findPairWithSum(arr = [], target) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] + arr[j] === target) {
                return [arr[i], arr[j]]
            }
        }
    }
    return []
}

console.log(findPairWithSum([10, 5, 2, 7, 8, 3], 10))
console.log(findPairWithSum([10, 5, 2, 7, 8, 3], 11))
console.log(findPairWithSum([10, 5, 2, 7, 8, 3], 15))


// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]

function rotateArrayLeft(arr = [], n) {
    let rotated = []
    if (n < 0) return undefined
    for (let i = 0; i < arr.length; i++) {
        rotated[i] = arr[(i + n) % arr.length]
    }
    return rotated
}

console.log(rotateArrayLeft([1, 2, 3, 4, 5], 2))
console.log(rotateArrayLeft([1, 2, 3, 4, 5], 7))
console.log(rotateArrayLeft([1, 2, 3, 4, 5], 0))
console.log(rotateArrayLeft([], 3))


// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]

function intersection(arr1 = [], arr2 = []) {
    let result = []
    for (let i = 0; i < arr1.length; i++) {
        for (let j = 0; j < arr2.length; j++) {
            if (arr1[i] === arr2[j]) {
                result[result.length] = arr1[i]
                break;
            }
        }
    }
    return result
}

console.log(intersection([1, 2, 3, 4, 5], [3, 4, 5, 6]))
console.log(intersection([1, 2, 3, 4, 5], [6]))
console.log(intersection([1, 2, 3, 4, 5], [1, 2, 3, 4, 5]))

// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.

// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }


function charFrequency(string) {
    let frequencyMap = {}
    for (let i = 0; i < string.length; i++) {
        let char = string[i]
        frequencyMap[char] = (frequencyMap[char] || 0) + 1
    }
    return frequencyMap
}

console.log(charFrequency("haedaradeeb"))


// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]


function flattenArray(arr = []) {
    let result = []
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] instanceof Array) {
            let flat = flattenArray(arr[i])
            for (let j = 0; j < flat.length; j++) {
                result[result.length] = flat[j]
            }
        } else {
            result[result.length] = arr[i]
        }
    }
    return result
}

console.log(flattenArray([1, [2, 3], [4, [5, 6]]]))
console.log(flattenArray([1, [2, 3], [4, [5, 6]], 7, 8, [9, 10]]))



// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"


function longestWord(sentence) {
    let words = sentence.split(" ")
    let longest = words[0]
    for (let i = 1; i < words.length; i++) {
        if (words[i].length > longest.length) {
            longest = words[i]
        }
    }
    return longest
}

console.log(longestWord("The quick brown fox jumped over jumpeo the lazy dog"))




// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'

function mostFrequent(arr = []) {
    let mostFrequentElement = 0
    let maxCount = 0
    for (let i = 0; i < arr.length; i++) {
        let count = 0
        for (let j = 0; j < arr.length; j++) {
            if (arr[i] === arr[j]) {
                count++
            }
        }
        if (count > maxCount) {
            maxCount = count
            mostFrequentElement = arr[i]
        }
    }
    return mostFrequentElement
}

console.log(mostFrequent([1, 2, 3, 2, 2, 4, 5, 2]))
console.log(mostFrequent(['a', 'b', 'c', 'a', 'b', 'a']))


// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.

// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)

function sortByAge(arr = []) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - 1 - i; j++) {
            if (arr[j].age > arr[j + 1].age) {
                let temp = arr[j]
                arr[j] = arr[j + 1]
                arr[j + 1] = temp
            }
        }
    }
    return arr
}

console.log(sortByAge([{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]))


// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)


function firstNonRepeatingChar(string) {
    for (let i = 0; i < string.length; i++) {
        let count = 0
        for (let j = 0; j < string.length; j++) {
            if (string[i] === string[j]) {
                count++
            }
        }
        if (count === 1) {
            return string[i]
        }
    }
    return null
}

console.log(firstNonRepeatingChar("swiss"))
console.log(firstNonRepeatingChar("aabbcc"))
console.log(firstNonRepeatingChar("hswiss"))
console.log(firstNonRepeatingChar(""))


// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.

// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]

function symmetricDifference(arr1 = [], arr2 = []) {
    let result = []
    for (let i = 0; i < arr1.length; i++) {
        let found = false
        for (let j = 0; j < arr2.length; j++) {
            if (arr1[i] === arr2[j]) {
                found = true
                break;
            }
        }
        if (!found) {
            result[result.length] = arr1[i]
        }
    }
        for (let i = 0; i < arr2.length; i++) {
        let found = false
        for (let j = 0; j < arr1.length; j++) {
            if (arr2[i] === arr1[j]) {
                found = true
                break;
            }
        }
        if (!found) {
            result[result.length] = arr2[i]
        }
    }
    return result
}

console.log(symmetricDifference([1, 2, 3, 4, 5], [3, 4, 5, 6]))
console.log(symmetricDifference([1, 2, 3, 4, 5], [6]))
console.log(symmetricDifference([1, 2, 3, 4, 5], [1, 2, 3, 4, 5]))
