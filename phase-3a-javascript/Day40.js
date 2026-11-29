// 🟨 Day 40: async / await and fetch
// KEY IDEA: await waits for a promise inside an async function. Put fetch inside try. fetch does not throw on 404, so check response.ok.

//LECTURE

// 1. The same wait() from Day39
const wait = (ms) => {
    return new Promise((resolve) => setTimeout(() => resolve("Waited"), ms));
};


// console.log("S"); // demo
// 2. async / await
const run = async () => {
    console.log("Start");
    const result = await wait(5000);
    console.log(result);
    console.log("End");
};


// run();
// console.log("E"); // demo


// 3. fetch with try / catch
const getTodo = async () => {
    try{
        const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
        if(!response.ok){
            throw new Error(`Request failed: ${response.status}`);
        }
        const data = await response.json();
        console.log(data.title);
    }
    catch(error){
        console.log(`Error: ${error.message}`);
    }
    finally{
        console.log("Finished");
    }
};

// getTodo();



// EXERCISE

// POINT 1 : Write async function showMessage() that waits 300 ms using wait and prints "Hello after wait". Call it.
const showMessage = async () =>{
    let result = await wait(300)
    console.log(result);
    console.log("Hello after wait");
}

// showMessage();


// GUESS : 
// Waited
// Hello

// OUTPUT : 
// Waited
// Hello


// POINT 2 : Print "1", call showMessage(), then print "2". Guess the order.
// console.log("1");
// showMessage();
// console.log("2");

// GUESS : 
// 1
// 2
// Waited
// Hello

// OUTPUT : 
// 1
// 2
// Waited
// Hello

// POINT 3 : Write getUser() that fetches https://jsonplaceholder.typicode.com/users/1 and prints the user's name and email.
const getUser = async () => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }
    const data = await response.json();
    console.log(`User name: ${data.name}, email: ${data.email}`);
  } catch (error) {
    console.log(`Error: ${error.message}`);
  }
};
// getUser();

// GUESS : User name : Leanne Graham and email : Sincere@april.biz
// OUTPUT : User name : Leanne Graham and email : Sincere@april.biz


// POINT 4 : Write getPost(id) that fetches https://jsonplaceholder.typicode.com/posts/${id} and prints the title. Call it with 1.
const getPost = async (id) => {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }
    const data = await response.json();
    console.log(data.title);
  } catch (error) {
    console.log(`Error: ${error.message}`);
  }
};

// getPost(1);       // prints the title




// CHALLENGE
// Challenge 1 : Call getPost(99999). What happens? Add a response.ok check so it prints a friendly error.
// getPost(99999);   // Error: Request failed: 404

// response.ok is true when the status is 200 to 299.
// fetch only throws on network failure, so for 404 or 500 we must check response.ok ourselves.




// Challenge 2 : Use try/catch to handle a bad address: fetch("https://this-address-does-not-exist-123.com"). Print error.message.
const badAddress = async () => {
  try {
    const response = await fetch("https://this-address-does-not-exist-123.com");
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.log(`Error: ${error.message}`);   
  }
};
// badAddress();

// OUTPUT : // Error: fetch failed



// Challenge 3 : Find the bug and explain:
// BUG CODE 
// const getTitle = async () => {
//   const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
//   const data = response.json();
//   console.log(data.title);
// };
// getTitle();

// BUG FIX CODE : 
const getTitle = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
  const data = await response.json();
  console.log(data.title);
};
// getTitle();

// Explanation : In this line of code "const data = response.json();" it is converting data in json which is async function so we need to use await until it process the data 

// OUTPUT :
// sunt aut facere repellat provident occaecati excepturi optio reprehenderit



// CHECKPOINT Question 3 : One question: why does fetch need two awaits, and what does response.ok check?
// Fetch need two awaits because first it need to wait until it fetch data from server/source and second is need to convert the data into json format 
// response.ok is use to check the does fetch api has successfully fetch the data.
