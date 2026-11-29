// Day 28: if / else, switch, and the Ternary Operator


// LECTURE
// 1. IF - ELSE IF - ELSE 
const marks = 72;

if(marks >= 90){
    console.log("Grade A");
}
else if(marks >= 60){
    console.log("Grade B");
}
else if(marks >= 40){
    console.log("Grade C");
}
else{
    console.log("Fail");
}



// 2. SWITCH
const day = 3;
switch (day){
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    default :
        console.log("Another day");
}


// 3. Ternary Condition
const age = 20;
const eligible = age >= 18 ? "Adult" : "Minor";
console.log(eligible);




// EXERCISE
// 1. IF - ELSE IF - ELSE 
const temperature = 32;

if (temperature >= 30){
    console.log("Hot");
}
else if (temperature >= 20){
    console.log("Pleasant");
}
else{
    console.log("Cold");
}

//Guess :  Hot
// OUTPUT : Hot



// 2. SWITCH 
const color = "green";

switch (color){
    case "red":
        console.log("Stop");
        break;
    case "yellow":
        console.log("Wait");
        break;
    case "green":
        console.log("Go");
        break;
    default :
        console.log("Invalid color")
}

//Guess :  Go
// OUTPUT : Go




// 3. Ternary Operator 
const number = 7;
const value = number % 2 === 0 ? "Even" : "Odd";
console.log(value);

//Guess :  Odd
// OUTPUT : Odd




//CHANLLENGE
// 1. REMOVE BREAK 
const color2 = "red";

switch (color2){
    case "red":
        console.log("Stop");
    case "yellow":
        console.log("Wait");
        break;
    case "green":
        console.log("Go");
        break;
    default :
        console.log("Invalid color")
}

// OUTPUT : Stop Wait

// Explaination : First it check case for red when it has matched with red so console.log statement has printed and when it has not found break statement.
// It has move to next console.log statement and prined the value after than it has found break statement so the opration has terminate and came out of the switch.



// 2. WRITE TERNARY OPERATOR
const marks2 = 35;
const result = marks2 >= 35 ? "Pass" : "Failed";
console.log(result);


// OUTPUT : Pass

// Explaination : Ternary operation can only for with 2 condition. For this example Grade A/B/C/Fail it has more than 2 condition statement therfore ternary operation is not good fit for this case.



//3. One question: what happens in a switch if you forget break?
// Explaination : If we forget break so it will print all the console statement from where the case is true till default