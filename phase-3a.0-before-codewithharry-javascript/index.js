//1. WAY TO PRINT IN JAVASCRIPT
// console.log("Hello World");
// alert("me");
// document.write("This is document write.");


//2. JAVASCRIPT CONSOLE API
// console.log("Hello World");
// console.warn("This is a warning.");
// console.error("This is an error");


//3. COMMENT
// I am single line comment 

/* Multi Line
Comment*/


//4. VARIABLES
var number1 = 300;
var number2 = 1200;
// console.log(number1 + number2);


//5. DATATYPES
//A. Number
var number1 = 511;
var number2 = 45.98;

// //B. String
var str1 = "This is a string";
var str2 = 'This is also a string';

//C. Objects
var marks = {
    manish : 45,
    ashish : 85,
    brijesh : 98
};
// console.log(marks)

//D. Boolean
var a = true;
var b = false;
// console.log(a,b);

var und = undefined;
var und;
// console.log(und);

var n = null;
// console.log(n);

/*
At a high level : There are two types of data types in Javascript
1. Primitive Datatypes : undefined, null, number, string, boolean and symbol
2. Reference Datatypes : Arrays and Objects
*/

//E. Array
var arr = [1, 2, "Manish", 4, 5];
// console.log(arr);


// 6. OPERATORS
// A. Arithematic Operator
var a = 20;
var b = 10;
// console.log('The value of a + b', a+b);
// console.log('The value of a - b', a-b);
// console.log('The value of a * b', a*b);
// console.log('The value of a / b', a/b);

//B. Assignment Operators
var c = b;
c += 2;
c -= 2;
c *= 2;
c /= 2;
// console.log(c);

//C. Comparsion Operators
var x = 50;
var y = 10;
// console.log(x==y);
// console.log(x<y);
// console.log(x<=y);
// console.log(x>y);
// console.log(x>=y);

//D. Logical Operators - AND, OR and NOT
// console.log(true && true)
// console.log(true && false)
// console.log(false && true)
// console.log(false && false)


// console.log(true || false)
// console.log(true || true)
// console.log(false || true)
// console.log(false || false)

// console.log(!true)
// console.log(!false)


//7. FUNCTIONS
function avg(a, b){
    return (a+b)/2;
}

c1 = avg(6,6);
c2 = avg(10,20);
// console.log(c2)


//8. CONDITIONS
/*
var age = 17;

if(age > 18){
    console.log("You are an adult.");
}
else if(age == 18){
    console.log("You have entered in adulthood.");
}
else{
    console.log("You are a kid.");
}
console.log("END OF CONDITION")
*/


//9. LOOPS
// A. FOR LOOP
/*
var arr = [1,2,3,4,5,6,7,8];
console.log(arr);

for (var i=0; i<arr.length; i++){
    console.log(arr[i]);
}

arr.forEach(Element => {console.log(Element)});
*/


// B. WHILE LOOP
// var arr = [1,2,3,4,5,6,7,8,9,10];
// const j = 0;
// let j = 0;
// while(j < arr.length){
//     console.log(arr[j]);
//     j++;
// }


// C. DO WHILE LOOP
// var arr = [1,2,3,4,5,6,7,8,9,10];
// let j = 20;
// do{
//     console.log(arr[j]);
//     j++;
// }
// while(j < arr.length);


//10. BREAK and CONTINUE
// var arr = [1,2,3,4,5,6,7,8];

// for (var i=0; i<arr.length; i++){
//     if(i == 2){
//         // break;
//         continue;
//     }
//     console.log(arr[i]);
// }


// 11. ARRAY METHODS and STRING METHODS
// let myArr = ["Camera", "Car", 10, null, 40, true];
// A. Array Method
// console.log(myArr);
// console.log(myArr.length);

// myArr.pop();
// console.log(myArr);

// myArr.push("Manish");
// console.log(myArr);

// myArr.shift();
// console.log(myArr);

// myArr.unshift("Grapes");
// console.log(myArr);

// myArr.pop();
// console.log(myArr);

// myArr.sort();
// console.log(myArr);

// B. String Method
// let = myString = "Manish is a good boy";
// console.log(myString);
// console.log(myString.length);
// console.log(myString.indexOf("good"));
// console.log(myString.slice(0,6));
// d = myString.replace("good", "better");
// console.log(d);


// 12. DATES
// let myDate = new Date();
// console.log(myDate.getTime());
// console.log(myDate.getFullYear());
// console.log(myDate.getDay());
// console.log(myDate.getMilliseconds());


//13. DOM Manipulation
// let elem = document.getElementById("click");
// console.log(elem);

// let elemClass = document.getElementsByClassName("container");
// console.log(elemClass);

// elemClass[0].style.background = "yellow";
// elemClass[0].classList.add("bg-primary");
// elemClass[0].classList.add("text-success");


// console.log(elemClass[0].innerHTML);
// console.log(elemClass[0].innerText);


// tn = document.getElementsByTagName('div');
// console.log(tn);

// createdElement = document.createElement('p');
// createdElement.innerText = "This is a para";
// tn[0].appendChild(createdElement);

// createdElement2 = document.createElement('b');
// createdElement2.innerText = "This is a created bold";
// tn[0].replaceChild(createdElement2, createdElement);
//removeChild(element) --> removes an element

// sel = document.querySelector('.container');
// console.log(sel);

// sel = document.querySelectorAll('.container');
// console.log(sel);


//We have use this function in HTML on button. When someone will click on button this message will be displayed.
// function Clicked(){
//     console.log("The button was clicked.");
// }


//14. Events
// firstContainer.addEventListener('click', function(){console.log("Clicked on container")})

// firstContainer.addEventListener('mouseover', function(){console.log("Mouse is hovered on the container")})

// firstContainer.addEventListener('mouseout', function(){console.log("The mouse is out of container.")})

// firstContainer.addEventListener('mouseup', function(){console.log("The mouse is up on container.")})

// firstContainer.addEventListener('mousedown', function(){console.log("The mouse is down on container.")})

// firstContainer.addEventListener('click', function(){document.querySelectorAll('.container')[1].innerHTML = "<b> We have clicked </b>"})

// let prevHTML = document.querySelectorAll('.container')[1].innerHTML;
// firstContainer.addEventListener('mouseup', function(){
//     document.querySelectorAll('.container')[1].innerHTML = prevHTML;
//     console.log("Mouse up when clicked on Container")
// })

// firstContainer.addEventListener('mousedown', function(){
//     document.querySelectorAll('.container')[1].innerHTML = "<b> We have clicked </b>";
//     console.log("Mouse down when clicked on Container")
// })



//15. Arrow Functions
// function summ(a,b){
//     return a+b;
// }

// summ1 = (a,b)=>{
//     return a+b;
// }



//16. setTimeout and setInterval
// logKaro = () => {
//     document.querySelectorAll('.container')[1].innerHTML = "<b> Set Interval Fired</b>"
//     console.log("This is your log")
// };

// setTimeout(logKaro, 5000);
// setInterval(logKaro, 2000);


// clr = setTimeout(logKaro, 2000);
// clr = setInterval(logKaro, 2000);
// clearInterval(clr);

// use clearInterval/clearTimeout to cancel setInterval/setTimeout


//17. Local Storage
// localStorage.setItem('name', 'Manish');
// localStorage;
// localStorage.getItem('name');
// localStorage.removeItem('name');
// localStorage.clear();


// 18. JSON
// obj = {name: 'Manish', length: 1 , a : {this : "that"}};
// json_obj = JSON.stringify(obj);
// console.log(typeof json_obj);
// console.log(json_obj);

// parsed = JSON.parse(`{"name":"Manish","length":1,"a":{"this":"that"}}`);
// console.log(parsed);


//19. Template Literials - Backticks
firstName = "Manish Jaiswal";
console.log(`this is my ${firstName}`);
