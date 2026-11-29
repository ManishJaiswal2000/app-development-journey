// 🟨 Day 39: Promises
// KEY IDEA: a promise is an object that gives a result later. It is pending,
// then either fulfilled (.then) or rejected (.catch). .finally always runs.


// ===== EXERCISE =====

// Point 1: wait(ms)
// const wait = (ms) => {
//   return new Promise((resolve) => {
//     setTimeout(() => resolve("Waited"), ms);
//   });
// };

// wait(500).then((value) => console.log(value));
// Output: Waited


// Point 2: checkAge
// const checkAge = (age) => {
//   return new Promise((resolve, reject) => {
//     if (age >= 18) {
//       resolve("Allowed");
//     } else {
//       reject(new Error("Too young"));
//     }
//   });
// };

// checkAge(20)
//   .then((value) => console.log(value))
//   .catch((error) => console.log(`Error: ${error.message}`));

// checkAge(15)
//   .then((value) => console.log(value))
//   .catch((error) => console.log(`Error: ${error.message}`));

// Output: Allowed
// Error: Too young


// Point 3: order
// console.log("1");
// wait(300).then(() => console.log("2"));
// console.log("3");
// Output: 1, 3, then 2 later


// Point 4: chain
// Promise.resolve(10)
//   .then((n) => n * 3)
//   .then((n) => n + 4)
//   .then((n) => console.log(n));
// Output: 34


// ===== CHALLENGE =====

// Point 1: finally on BOTH calls
// checkAge(20)
//   .then((value) => console.log(value))
//   .catch((error) => console.log(`Error: ${error.message}`))
//   .finally(() => console.log("Checked"));

// checkAge(15)
//   .then((value) => console.log(value))
//   .catch((error) => console.log(`Error: ${error.message}`))
//   .finally(() => console.log("Checked"));
// Output: "Checked" prints 2 times in total (once per call).
// Explanation: finally runs whether the promise was fulfilled or rejected.


// Point 2: getUser
// const getUser = (id) => {
//   return new Promise((resolve, reject) => {
//     if (id === 1) {
//       resolve({ name: "Manish", city: "Mumbai" });
//     } else {
//       reject(new Error("User not found"));
//     }
//   });
// };

// getUser(1).then((user) => console.log(user.name));
// // Output: Manish
// getUser(2).catch((error) => console.log(error.message));
// Output: User not found


// Point 3: Find the bug
// Bug code:
// const wait = (ms) => {
//   new Promise((resolve) => setTimeout(resolve, ms));
// };
// wait(500).then(() => console.log("Done"));
// Error: TypeError: Cannot read properties of undefined (reading 'then')

// Fix: add return
// const wait2 = (ms) => {
//   return new Promise((resolve) => setTimeout(resolve, ms));
// };
// wait2(500).then(() => console.log("Done"));
// Output: Done

// Explanation:
// The only bug is the missing return. With { } an arrow function must use
// return, otherwise wait(500) gives undefined, and undefined.then(...) crashes.
// setTimeout(resolve, ms) was already correct.


// ===== CHECKPOINT QUESTION =====
// What are the three states of a promise?
// Answer: pending, fulfilled, rejected.

