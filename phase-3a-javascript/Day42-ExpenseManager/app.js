// 🟨 Day 42: JavaScript Mini-Project (Gate Check) - app.js Part
// JS FILE NAME : app.js 
// KEY IDEA: import the module's functions, use them, handle errors with try/catch, and call async code last.


import { expenses, getTotal, addExpense, filterByCategory, getTitles, findById, sortByAmount, parseAmount, Expense} from "./expenses.js";


// Step 3 : Point 2 : total, titles, filter, findById
// console.log(getTotal(expenses));
// Output : 3122000

// console.log(getTitles(expenses));
// Output : [ 'Car', 'Bike', 'Home', 'Mobile', 'Laptop' ]

// console.log(filterByCategory(expenses, "Sedan"));
// Output : [ { id: 1, title: 'Car', category: 'Sedan', amount: 800000 } ]

// console.log(findById(expenses, 1));
// Output : { id: 1, title: 'Car', category: 'Sedan', amount: 800000 }

// console.log(findById(expenses, 99));
// Output : undefined


// Step 3 : Point 3 : addExpense, original unchanged
const updatedExpenses = addExpense(expenses, { id: 6, title: "Watch", category: "Accessory", amount: 30000 });

// console.log(getTotal(updatedExpenses));
// Output : 3152000
// console.log(getTotal(expenses));
// Output : 3122000 (unchanged)


// Step 3 : Point 4 : sorted list with a loop
// for (const item of sortByAmount(expenses)) {
//     console.log(`${item.title} (${item.category}): ₹${item.amount}`);
// }

// Output :
// Home (1 BHK): ₹2000000
// Car (Sedan): ₹800000
// Mobile (iPhone): ₹150000
// Bike (Daily Usage): ₹120000
// Laptop (Asus): ₹52000


// Step 4 : Point 1 : parseAmount with try/catch
// try {
//     console.log(parseAmount("250"));
//     console.log(parseAmount("abc"));
// } catch (error) {
//     console.log(`Error: ${error.message}`);
// }
// Output :
// 250
// Error: Invalid amount


// Step 4 : Point 2 : JSON
const convertToText = JSON.stringify(expenses, null, 2);
// console.log(convertToText);
// console.log(typeof convertToText);
// Output : string

// const backToObject = JSON.parse(convertToText);
// console.log(backToObject.length);
// Output : 5


// Bonus : class Expense
const expense1 = new Expense("Lunch", "Food", 150);
const expense2 = new Expense("Taxi", "Travel", 300);
// console.log(expense1.describe());
// Output : Lunch (Food): ₹150
// console.log(expense2.describe());
// Output : Taxi (Travel): ₹300


// Step 5 : async and fetch (call it LAST)
const loadSample = async () => {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
        if (!response.ok) {
            throw new Error(`Request failed: ${response.status}`);
        }
        const data = await response.json();
        console.log(data.title);
    } catch (error) {
        console.log(`Error: ${error.message}`);
    }
};

// loadSample();
// Output : delectus aut autem (prints last, because fetch takes time)




