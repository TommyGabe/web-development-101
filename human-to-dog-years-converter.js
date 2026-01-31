// Task 1: Creating a var named myAge and setting it to my age as a number
let myAge = 24;
// Task 2: Creating a var named earlyYears and saving 2 to it
let earlyYears = 2;
// Task 3: Reassigning earlyYears by taking value and multiplying it by 10.5
earlyYears = earlyYears *= 10.5;
// Task 4:  Subtracting 2 years  from myAge since it was accounted for the first two years
let laterYears = myAge - 2;
// Task 5: Multiplying laterYears by 4 to calculate number of dog years accounted for by later years.
laterYears = laterYears *= 4;
// Task 6: Checking the work so far up to this point by printing
console.log(earlyYears);
console.log(laterYears);
// Task 7: Adding earlyYears and LaterYears together to get my Age in dog years
let myAgeInDogYears = earlyYears + laterYears;
// Task 8: Creating a var myName and putting my name in a string in lower case
let myName = 'Tommy'.toLowerCase();
// Task 9: Creating a string interpol to display a sentence
console.log(`My name is ${myName}. I am ${myAge} years old in human years, which is ${myAgeInDogYears} years old in dog years.`)
