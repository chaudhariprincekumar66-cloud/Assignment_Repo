Q:1
// What is a callback function? Explain with a simple real-life example.
Answer:1
// when calling function inside another function that function call callback function.
//Ex:
// function deepDive(callback){
//     console.log("Hello everyone")
//     callback()
// }

// deepDive(function callback(){
//     console.log("Hi everyone")
// })

Q:2
// What is the difference between a synchronous callback and an asynchronous callback? Give one example of each.
Answer:2
// Synchronous callback: Runs immediately and blocks the rest of the code until it finishes. The outer function waits for the callback to complete before returning.
//Ex:
// [1,2,3].array.forEach(element => {
//     console.log(element)
// });

// Asynchronous callback: Scheduled to run later (after a timer, I/O, network request, or user event) without blocking subsequent lines of code. It is queued (e.g., via Web APIs and the event loop) and executes once the call stack is clear.
// Ex:
// settimeout(()=>{
//     console.log("Hello")
// },1000)


Q:3
//  What is a Higher-Order Function? Why are most functions that accept callbacks called Higher-Order Functions?
Answer:3
// function deepDive(callback){// Higher-Order Function 
//     callback()
// }
// deepDive((secCallback)=>{
//     secCallback()
//     console.log("4 calling")
//     function secCallback(thiCallback){
//         thiCallback()
//         console.log("3 calling")
//         function thiCallback(fourthCallback){
//             fourthCallback()
//             console.log("2 calling")
//             function fourthCallback(){
//                 console.log("1 calling")
//             }
//         }
//     }
// })


Q:4
// What is Callback Hell (Pyramid of Doom)? Why is it considered a problem, and what are the modern alternatives?
Answer:4
// function deepDive(callback){// Higher-Order Function 
//     callback()
// }
// deepDive((secCallback)=>{
//     secCallback()
//     console.log("4 calling")
//     function secCallback(thiCallback){
//         thiCallback()
//         console.log("3 calling")
//         function thiCallback(fourthCallback){
//             fourthCallback()
//             console.log("2 calling")
//             function fourthCallback(){
//                 console.log("1 calling")
//             }
//         }
//     }
// })


// Section B =>  Predict the Output

Q:5
// Predict the output of the following code before running it:
// function processUser(name, callback) {
//   console.log("Processing user: " + name);
//   callback();
// }


// function onComplete() {
//   console.log("Process completed!");
// }


// console.log("Start");
// processUser("Alex", onComplete);
// console.log("End");

Answer:5

// Start
// Processing user: Alex
// End


Q:6
// Predict the output of this code:
// console.log("A");

// setTimeout(function() {
//   console.log("B");
// }, 0);

// console.log("C");

// setTimeout(function() {
//   console.log("D");
// }, 1000);

// console.log("E");

Answer:6
//A
//C
//E
//B
//D


Q:7
// Coding Tasks
// Create a function called greetUser that accepts two parameters: name and a callback function.

// Inside the function, print "Hello, <name>"
// Then call the callback function.
// Pass a callback that prints "Welcome to the course!".
Answer:7
// function greetUser(name,callback){
//     console.log("Hello",name)
//     callback()
// }
// greetUser("jai",()=>{
//     console.log("Welcome to the course!")
// })


Q:8
// Synchronous Callback (Array Method)
// Create an array of numbers: [5, 10, 15, 20, 25].
// Use the forEach method with a callback to print each number multiplied by 2.

Answer:8
// numbers =  [5, 10, 15, 20, 25]
// numbers.forEach(e=>{
//     console.log(e*2)
// });


Q:9
// Asynchronous Callback (setTimeout)
// Write a program that:

// Prints "Task started"
// Uses setTimeout to print "Task completed" after 3 seconds
// Immediately prints "You can continue working"
Answer:9
// console.log("Task started")
// setTimeout(()=>{
//     console.log("Task completed")
// },3000)
// console.log("You can continue working")


// Higher-Order Function
Q:10
// Create a higher-order function called calculate that accepts three parameters: a, b, and a callback.

// Create two callback functions: add and multiply
// Call calculate twice — once with add and once with multiply
// Print the results.
Answer:10
// function calculate(a,b,callback){
//     callback(a,b)
// }
// let add = function(x,y){
//     console.log("addition :",x+y)
// }
// let multiply = function(x,y){
//     console.log("multiplication :",x*y)
// }

// calculate(5,2,add)
// calculate(7,8,multiply)


Q:11
//Filter with Callback
// Create an array of objects:
// const students = [
//   { name: "Riya", marks: 85 },
//   { name: "Aman", marks: 42 },
//   { name: "Sneha", marks: 67 },
//   { name: "Rohan", marks: 39 }
// ];
// Use the filter method with a callback to get only the students who scored 50 or above. Print the result.

Answer:11

// let p = students.filter((e)=>{
//     return e.marks>50
// })

// console.log(p)


// Section D: Challenge Questions
Q:12
// Nested Callbacks (Understanding Callback Hell)
// Write a program using nested setTimeout that prints the following messages with delays:

// "Step 1: Order placed" → immediately
// "Step 2: Food is being prepared" → after 2 seconds
// "Step 3: Food is ready" → after another 2 seconds
// "Step 4: Out for delivery" → after another 2 seconds
// Note: Use nested callbacks (do not use Promises or async/await).

Answer:12

// function deepDive(callback){
//     console.log("Step 1: Order placed")
//     callback()

// }

// deepDive(()=>{
//     setTimeout(()=>{
//         console.log("Step 2: Food is being prepare")
//         setTimeout(()=>{
//             console.log("Step 3: Food is ready")
//             setTimeout(()=>{
//                 console.log("Step 4: Out for delivery")
//             },2000)
//         },2000)
//     },2000)
// })


Q:13
// function repeatAction(n,callback){
//     callback()
// }


// for(let i = 0 ; i<N; i++){
//     repeatAction(N,function(){
//         console.log("Hello")
//     })
// }




function connectDB(callback) {
  setTimeout(() => {
    const connected = true;
    if (!connected) {
      return callback(new Error("DB connection failed"), null);
    }
    callback(null, { id: "db-1", name: "app_db" });
  }, 500);
}



function runQuery(db, sql, callback) {
  setTimeout(() => {
    if (!db) {
      return callback(new Error("No DB connection"), null);
    }
    callback(null, [{ id: 1, user: "Aarav" }]);
  }, 500);
}


// Usage
connectDB((err, db) => {
  if (err) return console.error("Error:", err.message);

  runQuery(db, "SELECT * FROM users", (err, rows) => {
    if (err) return console.error("Error:", err.message);
    console.log("Callback result:", rows);
  });
});












