//LECTURE
// const expense = {title: "Lunch", amount: 150, paid: true};

// const text = JSON.stringify(expense);
// console.log(text);
// console.log(typeof text);

// const backToObject = JSON.parse(text);
// console.log(backToObject);
// console.log(backToObject.title);
// console.log(typeof backToObject);

// const list = [{id : 1}, {id : 2}];
// console.log(JSON.stringify(list));

// console.log(JSON.stringify(expense, null, 2));




//EXERCISE : Part 2 (JSON)
const student = {name: "Manish", age: 25, skills: ["Python", "Git"]};
const studenText = JSON.stringify(student);
console.log(studenText);
console.log(typeof studenText);


const backToObject = JSON.parse(studenText);
console.log(backToObject.skills);


console.log(JSON.stringify(student, null, 2));

// GUESS : 
// {"name":"Manish","age":25,"skills":["Python","Git"]}
// string
// [ 'Python', 'Git' ]
// {
//   "name": "Manish",
//   "age": 25,
//   "skills": [
//     "Python",
//     "Git"
//   ]
// }

// OUTPUT : 
// {"name":"Manish","age":25,"skills":["Python","Git"]}
// string
// [ 'Python', 'Git' ]
// {
//   "name": "Manish",
//   "age": 25,
//   "skills": [
//     "Python",
//     "Git"
//   ]
// }



