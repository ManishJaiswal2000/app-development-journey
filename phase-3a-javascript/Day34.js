// 🟨 Day 34: Objects

//LECTURE
// const expense = {title : "Lunch", amount : 150, paid : true};

// //read
// console.log(expense.title);
// console.log(expense["amount"]);

// //change, add, delete
// expense.amount = 200;
// expense.category = "Food";
// delete expense.paid;
// console.log(expense);

// //missing key
// console.log(expense.date);

// //keys, values, entries
// console.log(Object.keys(expense));
// console.log(Object.values(expense));

// //loop over an object
// for (const key in expense){
//   console.log(`${key}: ${expense[key]}`);
// }


// //array of object (the most common shape in apps)
// const expenses = [
//   {title : "Lunch", amount : 150},
//   {title : "Taxi", amount : 300},
//   {title : "Book", amount : 450}
// ];

// const total = expenses.reduce((sum, e) => sum + e.amount , 0);
// console.log(total);

// const titles = expenses.map((e) => e.title);
// console.log(titles);

// const big = expenses.filter((e) => e.amount > 200);
// console.log(big);




//EXERCISE
// Guess first, then run. Use camelCase and const.

// Point  1 : Create const student = { name: "Manish", age: 25, city: "Mumbai" };. Print student.name and student["city"].
const student = {name : "Manish", age : 25, city : "Mumbai"};
console.log(student.name);
console.log(student["city"]);

// GUESS : 
// Manish
// Mumbai

// OUTPUT : 
// Manish
// Mumbai


// Point 2  : Change age to 26, add course: "React Native", and print the object.
student.age = 26;
student.course = "React Native";
console.log(student);

// GUESS : 
// {name : "Manish", age : 26, city : "Mumbai", course : "React Native"}

// OUTPUT : 
// { name: 'Manish', age: 26, city: 'Mumbai', course: 'React Native' }


// Point 3  : Delete city and print the object.
delete student.city;
console.log(student);

// GUESS : 
// {name : "Manish", age : 26, course : "React Native"}

// OUTPUT : 
// { name: 'Manish', age: 26, course: 'React Native' }


// Point 4  : Print student.phone. What do you get?
console.log(student.phone);

// GUESS : 
// undefined

// OUTPUT : 
// undefined



// Point 5  : Print Object.keys(student).
console.log(Object.keys(student));

// GUESS : 
// {name, age, course};

// OUTPUT : 
// [ 'name', 'age', 'course' ]






// CHALLENGE
// Point 1 : Create const tasks = [{ title: "Study", done: true }, { title: "Gym", done: false }, { title: "Cook", done: false }];
        // A. Use filter to get only the tasks not done.
        // B. Use map to get an array of all titles.
        // C. Use find to get the task titled "Gym".

const tasks = [{ title: "Study", done: true }, { title: "Gym", done: false }, { title: "Cook", done: false }];
    // CODE A 
    const notDoneTask = tasks.filter((task) => task.done === false);
    console.log(notDoneTask);
    //OUTPUT : [ { title: 'Gym', done: false }, { title: 'Cook', done: false } ]

    //CODE B
    const titleTask = tasks.map((task) => task.title);
    console.log(titleTask);
    //OUTPUT : [ 'Study', 'Gym', 'Cook' ]

    //CODE C
    const findTaskGym = tasks.find((task) => task.title === "Gym");
    console.log(findTaskGym);
    //OUTPUT : { title: 'Gym', done: false }



// Point 2 : Use a for...of loop to print Study: done or Gym: pending for each task (hint: ternary).
for (const item of tasks){
    console.log(item.done === true ? `${item.title} : done` : `${item.title} : pending` );
}

// Point 3 : Find the bug and explain:
// BUG CODE 
    // const key = "title";
    // const item = { title: "Lunch" };
    // console.log(item.key);
    // console.log(item[key]); 

// BUG FIX CODE
    // const key = "title";
    // const item = { title: "Lunch" };
    // console.log(item.key);     // ❌ undefined
    // console.log(item[key]);    // ✅ Lunch

// OUTPUT
// Lunch

// Explanation
// item.key looks for a property literally named key. The object only has title, so the result is undefined.
// item[key] uses the variable key, whose value is "title". So it reads item["title"] and gives Lunch.
// Don’t write item["key"]. Quotes make it the text key, so the bug comes back.


// CHECKPOINT 3 : One question: when do you use obj[key] instead of obj.key?
// When we are using for loop 