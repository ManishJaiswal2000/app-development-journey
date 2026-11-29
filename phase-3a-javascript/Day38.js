// 🟨 Day 38: Callbacks and Closures
// // KEY IDEA: a callback is a function passed to another function to run later;
// a closure is an inner function that remembers the outer function's variables.

// LECTURE 

// 1. Callback you write yourself
// const repeat = (times, action) => {
//   for (let i = 1; i <= times; i++) {
//     action(i);
//   }
// };

// repeat(3, (n) => console.log(`Round ${n}`));


// 2. Callback that runs later
// console.log("Start");
// setTimeout(() => {
//   console.log("Runs after 1 second");
// }, 1000);
// console.log("End");



// 3. Closure
// const makeCounter = () => {
//   let count = 0;
//   return () => {
//     count++;
//     return count;
//   };
// };



// const counterA = makeCounter();
// console.log(counterA());   // 1
// console.log(counterA());   // 2



// const counterB = makeCounter();
// console.log(counterB());   // 1 (separate backpack)





// 📝 EXERCISE

// Point 1 : Write runTwice(action) that calls action() two times. Call it with a callback that prints "Hello".
function action(){
    console.log("Hello");
}

function runTwice(action) {
    action();
    action();
};

// runTwice(action);

// GUESS : 
// Hello
// Hello

// OUTPUT :
// Hello
// Hello 


// Point 2 : Write applyToAll(numbers, callback) that loops through numbers and prints callback(number) for each. 
// Call it with [1, 2, 3] and a callback that doubles.
function doubles(value){
    console.log(value * 2);
}

function applyToAll(number, callback){
    number.forEach(element => {
        callback(element);
    });
}


const numbers = [1, 2, 3];
// applyToAll(numbers, doubles)

// GUESS : 
// 2
// 4
// 6

// OUTPUT : 
// 2
// 4
// 6


// Point 3 : Print "A", then use setTimeout (500 ms) to print "B", then print "C". Guess the order.
// console.log("A");
// setTimeout(() => {console.log("B")} , 500);
// console.log("C")

// GUESS : 
// A
// C 
// B 

// OUTPUT : 
// A
// C 
// B 


// Point 4 : Create makeCounter as in the example. Call one counter 3 times and print each result.
const makeCounter = () => {
    let count = 0;
    return () => {
        count++;
        return count;
    };
}

const counter1 = makeCounter();
// console.log(counter1());
// console.log(counter1());
// console.log(counter1());

// GUESS : 
// 1
// 2
// 3

// OUTPUT : 
// 1
// 2
// 3







// 🧪 CHALLENGE
// Point 1 : Write makeGreeter(greeting) that returns a function taking a name and returning `${greeting}, ${name}`. 
// Create sayHello and sayNamaste, and call both with "Manish".

const makeGreeter = (greeting) => {
    return (name) => `${greeting}, ${name}`;
};

const sayHello = makeGreeter("Hello");
const sayNamaste = makeGreeter("Namaste");

console.log(sayHello("Manish"));
console.log(sayNamaste("Manish"));

// Output:
// Hello, Manish
// Namaste, Manish


// Point 2 : Write makeAdder(x) that returns a function (y) => x + y. Create addFive and print addFive(10).
const makeAdder = (x) => {
  return (y) => x + y;
};

const addFive = makeAdder(5);
// console.log(addFive(10));


// Explain what addFive remembers.

// addFive remembers x = 5, the number passed to makeAdder(5).
// It keeps it even after makeAdder has finished (closure).
// So addFive(10) works out 5 + 10 = 15.


// OUTPUT : 15


// Point 3 : Find the bug and explain:
// BUG CODE 
// setTimeout(console.log("Hello"), 1000);

// FIX CODE 
// setTimeout(() => {console.log("Hello")}, 1000);


// Explanation: console.log("Hello") has brackets, so it runs IMMEDIATELY and prints Hello right away. 
// It returns undefined, so setTimeout receives undefined instead of a function. 
// The fix wraps it in an arrow function, so setTimeout gets a function to run after 1 second.
// Output of the fix: Hello (after 1 second)



// CHECKPOINT Question 3 : One question: what is a callback, in your own words?
// Answer : When we call a function inside a another function as an argument it is known as callback function

