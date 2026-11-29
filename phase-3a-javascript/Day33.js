// 🟨 Day 33: reduce, forEach, and sort

// EXERCISE
// const prices = [120, 450, 80, 300];

//reduce: total
// const total = prices.reduce((sum, price) => sum + price, 0);
// console.log(total);

//forEach
// prices.forEach((price) =>{
//     console.log(`Price: ${price}`);
// });


// sort: numbers need a compare function
// const nums = [10, 9, 100, 25];
// console.log([...nums].sort());                // wrong order
// console.log([...nums].sort((a, b) => a - b)); // [9, 10, 25, 100] ascending
// console.log([...nums].sort((a, b) => b - a)); // [100, 25, 10, 9] descending




//EXERCISE
const marks = [72, 45, 88, 30, 91];

// Point 1  : Use reduce to calculate the total marks. Print it.
const totalMarks = marks.reduce((sum, mark) => sum + mark, 0);
console.log(totalMarks);
// Guess : 326
// Output : 326



// Point 2  : Use forEach to print Mark: 72 and so on for each mark.
marks.forEach((mark) => console.log(`Mark: ${mark}`));
// Guess : Mark: 72  Mark: 45  Mark: 88  Mark: 30  Mark: 91
// Output : Mark: 72  Mark: 45  Mark: 88  Mark: 30  Mark: 91



// Point 3  : Sort the marks from highest to lowest (on a copy). Print it.
console.log([...marks].sort((a,b) => b-a));
// Guess : [ 91, 88, 72, 45, 30 ]
// Output : [ 91, 88, 72, 45, 30 ]



// Point 4  : Print marks at the end. Is it unchanged? Why?
console.log(marks);
// Output : [ 72, 45, 88, 30, 91 ]
// Explanation : Because he have copy the array instead of using the original array 




// CHALLENGE
// Point 1 : Use reduce with 0 as the start to find the highest mark. Hint: return mark > highest ? mark : highest.
const higestMark = marks.reduce((highest, mark) => mark > highest ? mark : highest,0);
console.log(higestMark);
// Output : 91

// Point 2 : Chain filter and reduce: total of only the marks above 40. Guess first.
const filterReduce = marks.filter((mark) => mark > 40).reduce((sum, mark) => sum+mark, 0);
console.log(filterReduce);
// Output : 296   

//Point 3 : Predict the output, then explain why:
// Prediction Code 
const items = [10, 9, 100, 25];
items.sort();
console.log(items);

// Output : [ 10, 100, 25, 9 ]
// Explanation : If we simple use sort() function it will treat the value as text



// CHECKPOINT 3 : One question: why do we pass a starting value (0) to reduce?
// Answer : The start value is the first value of the accumulator (sum) and sets the type of the result. Without it, reduce uses the first item and crashes on an empty array.



