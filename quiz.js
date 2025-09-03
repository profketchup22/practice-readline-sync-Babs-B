
const input = require('readline-sync');

// ask the user for their name 
let userName = input.question("What's your name? ");
console.log("Welcome, my pal, " + userName + "!");

// ask the user for their age for a number question
let userAge = Number(input.question("How old are you? "));
console.log("You don't look a day over " + (userAge - 10) + "!"); // just a joke

// ask the user for their favorite color for a string question
let userColor = input.question("What's your favorite color? ");
console.log(userColor + " is a great color!");

// ask the user a boolean question
let userBoolean = input.question("Is the sky blue? (yes/no) ");
if (userBoolean.toLowerCase() === "yes") {
    console.log("Correct! The sky is indeed blue.");
} else {
    console.log("Actually, the sky is blue.");
}

// transition to the more challenging questions
console.log("now for the challenge!");

// ask the user a question about NaN
let question = input.question("What is the result of 'hello' - 5 in JavaScript? ");
console.log("You said " + question);
console.log("The correct answer is NaN (Not a Number).");

// ask the user a question about truthy and falsy values
let boolAnswer = input.question("Is an empty string ('') truthy or falsy within JavaScript? ");
console.log("You answered: " + boolAnswer);
console.log("Correct answer: falsy");

// ask the user a question about null
let q = input.question("What value represents 'no value' in JavaScript? ");
console.log("You answered: " + q); 
console.log("Correct answer: null");

// ask the user a question about undefined
let q1 = input.question("What value indicates a variable that has been declared but not assigned a value? ");
console.log("You answered " + q1);
console.log("Correct answer, undefined");

// ask the user a question about strings 
let q2 = input.question(" What data type is 'Hello'? ");
console.log("You answered " + q2);
console.log("Correct answer is string");



// thank the user for playing
console.log("Thanks for playing, " + userName + "! Have a great day!");
