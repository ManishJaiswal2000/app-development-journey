// 🟨 Day 29: Loops (for, while, for...of) 


// LECTURE
// 1. for loop
// for (let i=1; i<=5; i++){
//     console.log(`Count: ${i}`);
// }


// 2. while loop
// let balance = 100;
// while (balance > 0){
//     console.log(`Balance: ${balance}`);
//     balance -= 30;
// }


// 3. for...of loop
// const fruits = ["Apple", "Banana", "Mango"];
// for (const fruit of fruits){
//     console.log(fruit);
// }


// 4. break and continue
// for (let i=1; i<=10; i++){
//     if (i===3) continue; // skip 3
//     if (i === 6) break;  // stop at 6
//     console.log(i);
// }




//EXERCISE

// Point 1 : A for loop that prints the numbers 1 to 10.
for(let i=1; i<=10; i++){
    console.log(i);
}
// Guess : 1 2 3 4 5 6 7 8 9 10
// Output : 1 2 3 4 5 6 7 8 9 10


// Point 2 : A for loop that prints only the even numbers from 1 to 20 (hint: % and ===).
for (let i=1; i<=20; i++){
    if(i%2===0){
        console.log(i);
    }
}

//Guess : 2 4 6 8 10 12 14 16 18 20
// Output : 2 4 6 8 10 12 14 16 18 20



// Point 3 : A while loop starting at let count = 5; that counts down and prints 5, 4, 3, 2, 1.
let count = 5;
while (count > 0){
    console.log(count);
    count -= 1;
}

//Guess : 5 4 3 2 1
// Output : 5 4 3 2 1



// Point 4 : A for...of loop over const subjects = ["Maths", "Science", "English"]; that prints Subject: Maths, and so on, using a template literal.
const subjects = ["Maths", "Science", "English"];
for (const subject of subjects){
    console.log(`Subject : ${subject}`);
}


//Guess :
// Subject : Maths
// Subject : Science
// Subject : English

// Output :
// Subject : Maths
// Subject : Science
// Subject : English




//CHALLENGE
// Point 1 : Use a for loop to calculate the sum of 1 to 100 in a let total = 0; variable, then print the total. (Guess the answer first: it is a famous number.)
let total = 0;
for(let i=1; i<=100; i++){
    total += i;
}
console.log(`Total sum from 1 to 100 is ${total}`);

// Guess : Total sum from 1 to 100 is 5550
// Output : Total sum from 1 to 100 is 5050



// Point 2 : Write a loop over const prices = [120, 450, 80, 300]; that prints only prices above 100 and skips the rest using continue.
const prices = [120, 450, 80, 300];
for (const price of prices){
    if(price > 100){
        console.log(price);
    }
    else{
        continue;
    }
}

// Output : 120 450 300



// Point 3 : Explain in your own words: what would happen if you forgot count-- inside your countdown while loop?
// Answer : It will go into infinte run 



//Question : One question: when would you pick while over for?
// Asnwer : when we have some condition to full fill rather that number of itration