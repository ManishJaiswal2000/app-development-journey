// 🟨 Day 31: Arrays and Basic Array Methods


//LECTURE
// const fruits = ["Apple", "Banana", "Mango"];

// console.log(fruits[0]);
// console.log(fruits[fruits.length - 1]);
// console.log(fruits.length);

// fruits.push("Kiwi");
// console.log(fruits);

// const remove = fruits.pop();
// console.log(remove);
// console.log(fruits);

// console.log(fruits.includes("Banana"));
// console.log(fruits.indexOf("Mango"));
// console.log(fruits.indexOf("Graphes"));


// fruits[0] = "Orange";
// console.log(fruits);




// EXERCISE
// Point 1 : Create const colors = ["Red", "Green", "Blue"];. Print the first color, the last color, and the length.
const colors = ["Red", "Green", "Blue"];
console.log(colors[0]);
console.log(colors[colors.length-1]);
console.log(colors.length);

// Guess : Red Blue 3
// Output : Red Blue 3



// Point 2 : push "Yellow" to colors, then print the array.
colors.push("Yellow");
console.log(colors);

// Guess : Red Green Blue Yellow 
// Output : [ 'Red', 'Green', 'Blue', 'Yellow' ]




// Point 3 : pop the last item, store it in const removedColor, and print both removedColor and colors.
const removedColor = colors.pop();
console.log(removedColor);
console.log(colors);

// Guess : Yellow  and Red Green Blue 
// Output : Yellow  and [ 'Red', 'Green', 'Blue' ] 


// Point 4 : Print colors.includes("Green") and colors.indexOf("Purple").
console.log(colors.includes("Green"));
console.log(colors.indexOf("Purple"));

// Guess : 
// true  
// -1

// Output : 
// true
// -1




// CHALLENGE
// Point 1 : Create const marks = [72, 45, 88, 30, 91];. Use a for...of loop (Day 29) to calculate the total and print the average.
const marks = [72, 45, 88, 30, 91];
let total = 0;

for(const mark of marks){
    total += mark;
}

const avg = total / marks.length;
console.log(avg);




// Point 2 : Predict the output of console.log(colors[10]); and explain why it doesn’t crash.
// Answer : undefined
// Explanation : In array index 10 is not present so it will show undefined



// Point 3 : Try this and explain what happens:
// CODE 
const numbers = [1, 2, 3];
// numbers = [4, 5, 6];

// Explanation : numbers is already declared with array using const and when we are trying to change the numbers with another array show it shwoing an error.
// Fix Code

numbers[0] = 4;
numbers[1] = 5;
numbers[2] = 6;
console.log(numbers);



// CHECKPOINT Question 3 : One question: why does push work on a const array, but reassigning it doesn’t?
// Answer : Push work because we are adding a numbers in same array instead of assinging a new array