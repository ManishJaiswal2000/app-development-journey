// 🟨 Day 32: map, filter, find (and reduce preview)

// LECTURE
// const prices = [120, 450, 80, 300];

//map: add 10% tax to every price
// const withTax = prices.map((price) => price * 1.1);
// console.log(withTax);

//filter: keep prices above 100
// const expensive = prices.filter((price) => price > 100);
// console.log(expensive);

// find : first price above 200
// const firstBig = prices.find((price) => price > 200);
// console.log(firstBig);


// original is unchanged
// console.log(prices);


// find with no match
// console.log(prices.find((price) => price > 1000));




//EXERCISE
const numbers = [1, 2, 3, 4, 5, 6];

// Point 1 : map to create doubled (each number × 2). Print it.
const doubled = numbers.map((number) => number * 2);
console.log(doubled);
// Guess :  [2, 4, 6, 8, 10, 12]
// Output : [ 2, 4, 6, 8, 10, 12 ]



// Point 2 : filter to create evens. Print it.
const evens = numbers.filter((number) => number % 2 === 0);
console.log(evens);
// Guess : [2,4,6]
// Output : [ 2, 4, 6 ]



// Point 3 : find the first number greater than 3. Print it.
const firstBigNumber = numbers.find((number) => number > 3);
console.log(firstBigNumber);
// Guess : 4
// Output : 4



// Point 4 : Print numbers at the end. Is it changed?
console.log(numbers);

// Guess : [1, 2, 3, 4, 5, 6]
// Output : [1, 2, 3, 4, 5, 6]





//CHALLENGE
// Point 1 : Using const names = ["manish", "riya", "arjun"];, use map to create an array of greetings like "Hello, manish" with a template literal.
const names = ["manish", "riya", "arjun"];
const greeting = names.map((name) => `Hello, ${name}`);
console.log(greeting);
// Output : [ 'Hello, manish', 'Hello, riya', 'Hello, arjun' ]



// Point 2 : Chain: from numbers, keep only the even numbers and then square each one, in one statement. Guess the result first.
const numbers2 = [1, 2, 3, 4, 5, 6];
const evenSquare = numbers2.filter((number) => number%2===0).map((number) => number * number);
console.log(evenSquare);

// Guess : [4, 16, 36]
// Output : [ 4, 16, 36 ]

// Point 3 : Find the bug, fix it, and explain:
// Bug version
// const doubled2 = numbers.map((n) => { n * 2 });
// console.log(doubled2);   // [ undefined, undefined, undefined, undefined, undefined, undefined ]

// Fixed version
const doubled2 = numbers.map((n) => n * 2);
console.log(doubled2);      // [ 2, 4, 6, 8, 10, 12 ]

// Explanation : When we are using curly braces then we need to use return



// CHECKPOINT :- Question 3 : One question: what is the difference between filter and find?
// Answer : filter will filter all the array value when the condition are true and find will one give the first value which saticfy the condition