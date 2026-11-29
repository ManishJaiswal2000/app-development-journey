// 🟨 Day 42: JavaScript Mini-Project (Gate Check) - expenses.js Part
// JS FILE NAME : expenses.js 
// KEY IDEA: keep data and logic in one module, export named functions that RETURN values, and never change the original list.


// Step 1: Data (expenses.js) - Create an array of objects with at least 5 expenses. Each has id, title, category and amount. (Days 31, 34)
export const expenses = [
  { id: 1, title: "Car", category: "Sedan", amount: 800000 },
  { id: 2, title: "Bike", category: "Daily Usage", amount: 120000 },
  { id: 3, title: "Home", category: "1 BHK", amount: 2000000 },
  { id: 4, title: "Mobile", category: "iPhone", amount: 150000 },
  { id: 5, title: "Laptop", category: "Asus", amount: 52000 },
];

// console.log(typeof expenses)  // Check type of the expenses
// Output : object

// Print all the lines using forEach 
// expenses.forEach((element) => {
//     console.log(element)
// });




// Step 2: Functions (expenses.js), all exported as named exports (Days 30, 37):


// Point 1 : getTotal(list): returns the total amount. (reduce, with start value 0)
export const getTotal = (list) => list.reduce((sum, listItem) => sum + listItem.amount, 0);
// console.log(getTotal(expenses));   
// Output : 3122000


// Point 2 : addExpense(list, newExpense): returns a new array, original unchanged. (spread)
// A new expense is ONE object, so no "..." in front of newExpense
export const addExpense = (list, newExpense) => {
    return [...list, newExpense];
};

// console.log(addExpense(expenses, { id: 6, title: "Watch", category: "Accessory", amount: 30000 }));
// Output : the 5 expenses plus the Watch object at the end
// console.log(expenses.length);
// Output : 5 (original unchanged)


// Point 3 : filterByCategory(list, category): returns only that category. (filter)
// category is ONE string, and the function RETURNS the matches
export const filterByCategory = (list, category) =>
    list.filter((item) => item.category === category);

// console.log(filterByCategory(expenses, "Sedan"));
// Output : [ { id: 1, title: 'Car', category: 'Sedan', amount: 800000 } ]


// Point 4 : getTitles(list): returns an array of titles. (map)
export const getTitles = (list) => list.map((listItem) => listItem.title);
// console.log(getTitles(expenses));   
// Output : [ 'Car', 'Bike', 'Home', 'Mobile', 'Laptop' ]


// Point 5 : findById(list, id): returns one expense or undefined. (find)
export const findById = (list, id) => list.find((listItem) => listItem.id === id);
// console.log(findById(expenses, 1));  
// Output : { id: 1, title: 'Car', category: 'Sedan', amount: 800000 }

// console.log(findById(expenses, 7)); 
// Output : undefined 


// Point 6 : sortByAmount(list): returns a list sorted high to low without changing the original. (copy, then sort with a compare function)
// [...list] makes a copy first, so the original order stays the same
export const sortByAmount = (list) => [...list].sort((a, b) => b.amount - a.amount);

// console.log(sortByAmount(expenses));
// Output : Home, Car, Mobile, Bike, Laptop (highest amount first)
// console.log(expenses[0].title);
// Output : Car (original order unchanged)


// Step 4 : Point 1 : parseAmount(text) (Day 36)
export const parseAmount = (text) => {
    const amount = Number(text);
    if (Number.isNaN(amount)) {
        throw new Error("Invalid amount");
    }
    return amount;
};


// Bonus : class Expense (Day 41)
export class Expense {
    constructor(title, category, amount) {
        this.title = title;
        this.category = category;
        this.amount = amount;
    }

    describe() {
        return `${this.title} (${this.category}): ₹${this.amount}`;
    }
}