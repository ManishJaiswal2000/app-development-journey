// 🟨 Day 30: Functions and Arrow Functions


//LECTURE
// 1. Function Declaration
// function greet(name){
//     return `Hello, ${name}`;
// }
// console.log(greet("Manish"));


// 2. Arrow Function
// const add = (a,b) => {
//     return a+b;
// };
// console.log(add(3,4));


// 3. Short arrow function (one expression, implicit return)
// const square = (n) => n*n;
// console.log(square(5));


// 4. Default parameter
// const welcome = (guest_name = "Guest") => `Welcome, ${guest_name}`;
// console.log(welcome());
// console.log(welcome("Manish"));


// 5. No return
// function sayHi(){
//     console.log("Hi");
// }

// const result = sayHi();
// console.log(result);




// EXERCISE
// Point 1 : A function declaration double(n) that returns n * 2. Print double(8)
function double(n){
    return n*2;
}
console.log(double(8));

// Guess : 16
// Output : 16


// Point 2 : An arrow function is Even that returns true if a number is even (use % and ===). Test it with 4 and 7.
const even_number = (number) => number%2===0;
console.log(even_number(4));
console.log(even_number(7));

// Guess : true false
// Output : true false


// Point 3 : An arrow function fullName(first, last = "Jaiswal") that returns "Manish Jaiswal" style text using a template literal. Call it with one argument and with two.
const fullName = (first, last = "Jaiswal") => `${first} ${last}`;
console.log(fullName("Manish"));

// Guess : Manish Jaiswal
// Output : Manish Jaiswal


// Point 4 : A function calculateTotal(price, quantity) that returns the total. Print it using a template literal.
const calculateTotal = (price, quantity) => price * quantity;
console.log(`Total amount is ${calculateTotal(10, 2)}`);

// Guess : The price of an item is 10 and number of quantity is 2, So, total amount is 20.
// Output : The price of an item is 10 and number of quantity is 2, So, total amount is 20.





// CHALLENGE
// Point 1 : Write a short arrow function (no { }) called toRupees that takes an amount and returns text like ₹250.
const toRupees = (amount) => `₹${amount}`;
console.log(toRupees(250));


// Point 2 : Find the bug, then fix it and explain why it happens:
// Given Code 
// const triple = (n) => { n * 3 };
// console.log(triple(4));

//Fix Code
// const triple = (n) =>  n * 3;
// console.log(triple(4));
// Explanation : When ever we are using curly bracket so we need to write return in arrow function.



// Point 3 : Write a function grade(marks) that returns "Pass" if marks are 40 or above, else "Fail". 
// Use return, not console.log, inside it. Call it and print the result.
function grade(marks){
    if(marks >= 40){
        return "Pass";
    }
    else{
        return "Fail";
    }
}

const result1 = grade(40);
console.log(result1);



// Checkpoint Question 3: One question: what is the difference between a function that prints and a function that returns?
// Answer : prints function is use to display on screen and return is use to store the result

