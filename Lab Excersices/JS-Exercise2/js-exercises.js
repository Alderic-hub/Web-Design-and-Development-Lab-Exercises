// 1. Even or Odd
function evenOrOdd(num) {
    if(num % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
}

// 2. Reverse a Word
function reverseWord(word) {
    return word.split('').reverse().join('');
}

// 3. Find the Largest Number
function largestNumber(arr) {
    let max = arr[0];
    for(let i = 1; i < arr.length; i++) {
        if(arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

// 4. Count Vowels
function countVowels(str) {
    let count = 0;
    let vowels = "aeiouAEIOU";
    for(let i = 0; i < str.length; i++) {
        if(vowels.indexOf(str[i]) !== -1) {
            count++;
        }
    }
    return count;
}

// 5. Multiplication Table
function multiplicationTable(num) {
    for(let i = 1; i <= 10; i++) {
        console.log(num + " x " + i + " = " + (num * i));
    }
}

// 6. Remove Duplicates
function removeDuplicates(arr) {
    let newArr = [];
    for(let i = 0; i < arr.length; i++) {
        if(newArr.indexOf(arr[i]) === -1) {
            newArr.push(arr[i]);
        }
    }
    return newArr;
}

// 7. Sum of Digits
function sumOfDigits(num) {
    let sum = 0;
    let str = num.toString();
    for(let i = 0; i < str.length; i++) {
        sum += parseInt(str[i]);
    }
    return sum;
}

// 8. Palindrome Checker
function isPalindrome(str) {
    let reversed = str.split('').reverse().join('');
    return str === reversed;
}

// 9. Longest Word in a Sentence
function longestWord(sentence) {
    let words = sentence.split(' ');
    let longest = words[0];
    for(let i = 1; i < words.length; i++) {
        if(words[i].length > longest.length) {
            longest = words[i];
        }
    }
    return longest;
}

// 10. Frequency Counter
function frequencyCounter(str) {
    let freq = {};
    for(let i = 0; i < str.length; i++) {
        let char = str[i];
        if(freq[char]) {
            freq[char]++;
        } else {
            freq[char] = 1;
        }
    }
    return freq;
}
