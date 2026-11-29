// ===== DAY 27: Operators, ===, truthy/falsy =====

// LECTURE
console.log(10 === "10");
console.log(10 !== 10);
console.log(7 % 3);
console.log(Boolean(null));
console.log(Boolean("false"));
console.log(Boolean(-1));

// Guess:
// false
// false
// true   <- wrong, % is remainder
// false
// true
// true

// Output:
// false
// false
// 1
// false
// true
// true


// EXERCISE
const marks = 72;
const attendance = 80;
console.log(marks >= 40 && attendance >= 75);
// Output: true


// CHALLENGE

// 1.
const username1 = "";
console.log(username1 || "Guest");
// Output: Guest

// 2.
const username2 = "Manish";
console.log(username2 || "Guest");
// Output: Manish
// Reason: "Manish" is truthy, so || returns the left side.

// 3.
console.log(0 || "default");
// Output: default
// Reason: 0 is falsy, so || returns the right side.

console.log(0 === false);
// Output: false
// Reason: 0 is a number and false is a boolean. === checks type too.