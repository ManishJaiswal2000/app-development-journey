// 🟨 Day 41: Classes
// KEY IDEA: a class is a blueprint; new makes an object from it and runs the
// constructor; this.name = name stores data on the object (name = name does nothing).

// LECCTURE

// 1. A basic class
class Expense {
    constructor(title, amount) {
        this.title = title;
        this.amount = amount;
    }

    describe() {
        return `${this.title}: ₹${this.amount}`;
    }

    addTax(percent){
        return this.amount + (this.amount * percent) / 100;
    }
}

const lunch = new Expense("Lunch", 150);
// console.log(lunch.title);
// console.log(lunch.describe());
// console.log(lunch.addTax(10));




//2. Each object is seprate
const taxi = new Expense("Taxi", 300);
// taxi.amount = 350;
// console.log(taxi.describe());
// console.log(lunch.describe());




//3. Inheritance
class TravelExpense extends Expense{
    constructor(title, amount, distance){
        super(title, amount);
        this.distance = distance;
    }

    costPerKm(){
        return this.amount / this.distance;
    }
}

const trip = new TravelExpense("Train", 500, 100);
// console.log(trip.describe());
// console.log(trip.costPerKm());




// 📝 EXERCISE


// Point 1 : Create a class Student with a constructor taking name and age. 
// Add a method introduce() that returns "Hi, I am Manish and I am 25" style text.
class Student{
    constructor(name, age){
        this.name = name;
        this.age = age;
    }

    introduce(){
        return `Hi, I am ${this.name} and I am ${this.age}`
    }
}

const student1 = new Student("Manish", 25);
// console.log(student1.introduce());

// Guess : Hi, I am Manish and I am 25
// Output : Hi, I am Manish and I am 25



// Point 2 : Create two students with new and print both introductions.
const student2 = new Student("Ashish Bhai", 29);
const student3 = new Student("Brijest Bhai", 24);
// console.log(student2.introduce());
// console.log(student3.introduce());

// Guess : 
// Hi, I am Ashish Bhai and I am 29
// Hi, I am Brijest Bhai and I am 24

// Output : 
// Hi, I am Ashish Bhai and I am 29
// Hi, I am Brijest Bhai and I am 24



// Point 3 : Add a method birthday() that increases age by 1 and returns nothing. 
// Call it on one student and print the introduction again.
class Student1 {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  introduce() {
    return `Hi, I am ${this.name} and I am ${this.age}`;
  }
  birthday() {
    this.age += 1;
  }
}

const student4 = new Student1("Jay Bhai", 29);
student4.birthday();
// console.log(student4.introduce());

// Guess : Hi, I am Jay Bhai and I am 30
// Output : Hi, I am Jay Bhai and I am 30



// Point 4 : Create a class Course with title and price, and a method discounted(percent) that returns the new price.
// Print discounted(20) for a course priced 1000.
class Course{
    constructor(title, price){
        this.title = title;
        this.price = price;
    }

    discounted(percent){
        return this.price - ((this.price * percent) / 100);
    }
}

const course1 = new Course("Stock Market", 1000);
// console.log(course1.discounted(20));


// Guess : 800
// Output : 800





// 🧪 CHALLENGE

// Point 1 : Create class Teacher extends Student that adds a subject property (use super). 
// Add a method teach() returning "Manish teaches Maths" style text. Call introduce() and teach() on one teacher.
class Teacher extends Student{
    constructor(name, age, subject){
        super(name, age);
        this.subject = subject;
    }

    teach(){
        return `${this.name} teaches ${this.subject}`;
    }
}

const teacher = new Teacher("Manish", 25, "Maths");
// console.log(teacher.introduce());
// console.log(teacher.teach());

// Output : 
// Hi, I am Manish and I am 25
// Manish teaches Maths




// Point 2 : Create a class Counter with a count starting at 0, and methods increment() and getCount(). 
// Compare it in one sentence with the makeCounter closure from Day 38.
class Counter{
    count = 0;

    increment(){
        this.count += 1;
    }

    getCount(){
        return this.count;
    }
}

const counterA = new Counter();
counterA.increment();
// console.log(counterA.getCount());

// Output : 1
// Comparison: both keep a private-feeling count between calls. makeCounter does it with a closure (a function remembering a variable); Counter does it with an object that stores count on this.





// Point 3 Find the bug and explain:
// BUG CODE 
// class Product {
//   constructor(name, price) {
//     name = name;
//     price = price;
//   }
// }
// const p = new Product("Pen", 10);
// console.log(p.name);


// FIX CODE :
class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }
}
const p = new Product("Pen", 10);
console.log(p.name);

// Explanation : name = name will assign the value itself. Therefore nothing has been stored.




// CHECKPOINT Question 3 : One question: what does this mean inside a class, and what does new do?
// Answer: this points to the specific object being worked on, so each object stores its own data. 
// new builds a fresh object from the class, runs the constructor automatically, and returns the new object.