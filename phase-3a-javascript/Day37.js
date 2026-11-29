// 🟨 Day 37: Modules and JSON

// LECTURE
// import greet, {add, mutiply} from "./Day37mathTools.js";

// console.log(greet("Manish"));
// console.log(add(2,3));
// console.log(mutiply(4,5));



//EXERCISE : MODULE FIRST
// import { square, double } from "./day37shapes.js";
// console.log(square(6));
// console.log(double(6));


//GUESS : 
// 36
// 12

// OUTPUT
// 36
// 12


// CHALLENGE
// POINT 1 : Wrap JSON.parse("{'name': 'Manish'}") in try/catch and print a friendly message. Explain why it fails (hint: quotes).

try {
  JSON.parse("{'name': 'Manish'}");
} catch (error) {
  console.log("Invalid JSON: use double quotes inside JSON text");
  console.log(error.message);
}

// OUTPUT : Invalid JSON: use double quotes inside JSON text
// Expected property name or '}' in JSON at position 1 (line 1 column 2)

// Explanation:
// JSON copy is a DEEP copy: nested things like tags are copied too,
// so changing jsonCopy.tags does not touch original.
// Spread copy is a SHALLOW copy: only the top level is copied.
// The tags array is still shared, so changing spreadCopy.tags[0]
// also changes original.tags[0].
// Rule: { ...obj } is fine when you change top-level keys (React state updates).
// Be careful with nested data.



// POINT 2 : Predict the output, then run:
// CODE 
// const data = { title: "Lunch", note: undefined, run: () => 1 };
// console.log(JSON.stringify(data));

// GUESS : Don't know
// OUTPUT : {"title":"Lunch"}
// Explanation: JSON.stringify drops undefined values and functions, so only title survives.



// POINT 3 : Using const original = { name: "Riya", tags: ["a", "b"] };, 
// make a copy with JSON.parse(JSON.stringify(original)). 
// Change copy.tags[0] to "z" and print both. 
// Then repeat with a spread copy { ...original }. Is original changed each time?

const original = { name: "Riya", tags: ["a", "b"] };
const jsonCopy = JSON.parse(JSON.stringify(original));
jsonCopy.tags[0] = "z";

console.log(jsonCopy);   // { name: 'Riya', tags: [ 'z', 'b' ] }
console.log(original);   // { name: 'Riya', tags: [ 'a', 'b' ] }  unchanged



const spreadCopy = { ...original };
spreadCopy.tags[0] = "z";

console.log(spreadCopy); // { name: 'Riya', tags: [ 'z', 'b' ] }
console.log(original);   // { name: 'Riya', tags: [ 'z', 'b' ] }  CHANGED!





// CHECKPOINT 3 : One question: what is the difference between a named export and a default export?
// Answer : In export we need to use {} with the same name while import but in default we can simple without with other name as well but default must be only 1 in the file 