// 🟨 Day 36: try / catch and Error Handling

// ===== EXERCISE =====

// Point 1: read user.name where user is null
try {
  const user = null;
  console.log(user.name);
} catch (error) {
  console.log("Cannot read name");
  console.log(`Error: ${error.message}`);
}
// Output:
// Cannot read name
// Error: Cannot read properties of null (reading 'name')


// Point 2: add finally
try {
  const user = null;
  console.log(user.name);
} catch (error) {
  console.log("Cannot read name");
  console.log(`Error: ${error.message}`);
} finally {
  console.log("Done");
}
// Output:
// Cannot read name
// Error: Cannot read properties of null (reading 'name')
// Done


// Point 3: safeDivide
const safeDivide = (a, b) => {
  if (b === 0) {
    throw new Error("Cannot divide by zero");
  }
  return a / b;
};

try {
  console.log(safeDivide(8, 2));
  console.log(safeDivide(8, 0));
} catch (error) {
  console.log(`Error: ${error.message}`);
}
// Output:
// 4
// Error: Cannot divide by zero


// Point 4: JSON.parse, each test in its own try/catch
try {
  const data = JSON.parse('{"title": "Lunch"}');
  console.log(data.title);                // dot, not data(title)
} catch (error) {
  console.log(`Error: ${error.message}`);
}
// Output: Lunch

try {
  JSON.parse("{title: Lunch}");           // invalid: keys need double quotes
} catch (error) {
  console.log(`Error: ${error.message}`);
}
// Output: Error: Expected property name or '}' in JSON at position 1 (line 1 column 2)
// (exact wording can differ slightly between Node versions)


// ===== CHALLENGE =====

// Point 1: parseAmount
const parseAmount = (text) => {
  const amount = Number(text);
  if (Number.isNaN(amount)) {
    throw new Error("Invalid amount");
  }
  return amount;
};

try {
  console.log(parseAmount("250"));
  console.log(parseAmount("abc"));
} catch (error) {
  console.log(`Error: ${error.message}`);
}
// Output:
// 250
// Error: Invalid amount


// Point 2: order of output
try {
  console.log("A");
  throw new Error("Oops");
  console.log("B");
} catch (error) {
  console.log("C");
} finally {
  console.log("D");
}
console.log("E");
// Output: A C D E (each on its own line)
// "B" never runs because throw stops the try block.
// "Oops" is never printed because catch only prints "C".


// Point 3: the bug is the EMPTY catch
try {
  const result = JSON.parse("{bad json}");
} catch (error) {
  console.log(`Error: ${error.message}`);   // the error is now visible
}
console.log("Finished");
// Output:
// Error: Expected property name or '}' in JSON at position 1 (line 1 column 2)
// Finished

// Explanation:
// The original catch block was empty, so the error was hidden silently.
// A silent failure makes bugs very hard to find.
// The fix is to report the error in catch, not to change the input.


// ===== CHECKPOINT QUESTION =====
// When does finally run?
// Answer: finally runs after try and catch, every time: whether try succeeded,
// catch ran, or an error was thrown. It is used for cleanup, such as hiding a
// loading spinner.