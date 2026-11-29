// 🟨 Day 35: Destructuring, Spread, and Rest

// LECTURE

// 1. Object destructuring
// const expense = { title: "Lunch", amount: 150, category: "Food" };
// const { title, amount } = expense;
// console.log(title, amount);

// // rename and default value
// const { category: type, date = "Today" } = expense;
// console.log(type, date);

// // 2. Array destructuring (by position)
// const colors = ["Red", "Green", "Blue"];
// const [first, second] = colors;
// console.log(first, second);

// // 3. Spread with arrays
// const more = ["Yellow", "Pink"];
// const allColors = [...colors, ...more];
// console.log(allColors);

// const copy = [...colors];          // a copy (Day 33)

// // 4. Spread with objects (copy and change)
// const updated = { ...expense, amount: 200 };
// console.log(updated);
// console.log(expense);              // unchanged

// // 5. Rest
// const [head, ...others] = colors;
// console.log(head, others);

// const add = (...numbers) => numbers.reduce((sum, n) => sum + n, 0);
// console.log(add(1, 2, 3, 4));




// 2. EXERCISE
// Point 1 : Create const student = { name: "Manish", age: 25, city: "Mumbai" };. Destructure name and city, and print them.
const student = { name: "Manish", age: 25, city: "Mumbai" };
const {name, city} = student;
console.log(name, city);

//GUESS : Manish Mumbai
// OUTPUT : Manish Mumbai


// Point 2 : Create const nums = [10, 20, 30, 40];. Destructure the first two into a and b, and print them.
const nums = [10, 20, 30, 40];
const [a, b] = nums;
console.log(a,b);
//GUESS :  10 20
// OUTPUT : 10 20


// Point 3 : Create const allNums = [...nums, 50, 60]; and print it.
const allNums = [...nums, 50, 60];
console.log(allNums);
//GUESS : [ 10, 20, 30, 40, 50, 60 ]
// OUTPUT : [ 10, 20, 30, 40, 50, 60 ]


// Point 4 : Create const olderStudent = { ...student, age: 26 };. Print both student and olderStudent.
const olderStudent = { ...student, age: 26 };
console.log(student);
console.log(olderStudent);
//GUESS : 
// { name: 'Manish', age: 25, city: 'Mumbai' }
// { name: 'Manish', age: 26, city: 'Mumbai' }

// OUTPUT : 
// { name: 'Manish', age: 25, city: 'Mumbai' }
// { name: 'Manish', age: 26, city: 'Mumbai' }





//3. CHALLENGE
// Point 1 : Use rest: const [winner, ...others] = ["Riya", "Arjun", "Sam", "Neha"];. Print winner and others.
const [winner, ...others] = ["Riya", "Arjun", "Sam", "Neha"]
console.log(winner);
console.log(others);

// OUTPUT : 
// Riya
// [ 'Arjun', 'Sam', 'Neha' ]


// Point 2 : Write an arrow function sumAll(...values) that returns the total. Call it with 3 numbers and with 5 numbers.
const sumAll = (...numbers) => numbers.reduce((sum, start) => sum + start, 0);
console.log(sumAll(1,2,3));
console.log(sumAll(1,2,3,4,5));

// OUTPUT : 
// 6
// 15


//Point 3 :Find the bug and explain (hint: think about what spread does):
// Bug Code 
// const tasks = [{ title: "Study", done: false }];
// const newTasks = tasks.push({ title: "Gym", done: false });
// console.log(newTasks);


//FIX CODE
// const tasks1 = [{ title: "Study", done: false }];
// const newTasks1 = [...tasks1, { title: "Gym", done: false }];
// console.log(newTasks1);




// Explanation:
// tasks IS an array, so push is allowed. The bug is what push returns:
// push changes the original array and returns the new LENGTH (a number).
// So newTasks is 2, not an array of tasks.
// Fix: [...tasks, newItem] makes a NEW array and leaves tasks unchanged.


// CHECKPOINT 3: what is the difference between spread and rest?
// Answer: Spread OPENS an array/object into separate pieces. It is used when
// building a value: [...a, ...b] or { ...obj, key: value }.
// Rest PACKS leftover pieces into one array/object. It is used when receiving
// values: const [first, ...others] = list, or (...nums) => ...
// Spread is not only for copying: it also combines and overrides.
