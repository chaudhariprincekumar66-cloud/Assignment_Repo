// section-1
Question:1
// What will be the state of the following Promise right after it is created?
// const p = new Promise((resolve, reject) => {
//   setTimeout(() => resolve("Done"), 1000);
// });
// console.log(p);
Answer:1
//pending


Question:2
// Find and fix the issue in this code so that it correctly creates a Promise:
// const myPromise = Promise((resolve, reject) => {
//   resolve("Hello");
// });

Answer:2
// const myPromise =new Promise((resolve, reject) => {
//   resolve("Hello");
// });


Question:3
// Explain the three states of a Promise and what happens once a Promise reaches either of the final two states.
Answer:3
// Pending: The initial state when the Promise is created. The asynchronous operation is still running and has neither succeeded nor failed yet.

// Fulfilled: The asynchronous operation completed successfully, and resolve(value) was called, giving the Promise a resulting value.

// Rejected: The asynchronous operation failed, and reject(error) was called (or an error was thrown), giving the Promise a reason/error for the failure.

Question:4
// Create a Promise that waits 2 seconds and then resolves with the message "Learning Promises".
Answer:4

// let promise = new Promise((res,rej)=>{
//     setTimeout(()=>{
//         res("Learning Promises")
//     },2000)
// })

// promise.then((result)=>{
//     console.log(result)
// }).catch((err)=>{
//     console.log(err.message)
// })


Question:5
// Write a Promise that has a 50% chance of resolving with "You won!" and a 50% chance of rejecting with "Try again". Use Math.random().
Answer:5
// let promise = new Promise((res,rej)=>{
//     setTimeout(()=>{
//     if (Math.random()<=0.5){
//         res("You won!")
//     }else{
//         rej("Try again")

//     }
// },1000)
// })

// promise.then((result)=>{
//     console.log(result)
// }).catch((err)=>{
//     console.log(err)
// })


// Section 2
Question:1
// What will be printed in the console?
// const p = new Promise((resolve, reject) => {
//   console.log("Inside executor");
//   resolve("Success");
// });
// console.log("After creating Promise");

Answer:1
// Inside executor
// After creating Promise

Question:2
// The following code is supposed to create a Promise that rejects after 1 second, but it is not working correctly. Fix it:
// const order = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve("Order failed");
//   }, 1000);
// });
Answer:2
// const order = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve("Order failed");
//   }, 1000);
// });
// order.then((result)=>{
//     console.log(result)
// }).catch((err)=>{
//     console.log(err.message)
// })


Question:3
// Write a Promise that checks a variable isLoggedIn. If it is true, resolve with "Welcome back!". If it is false, reject with "Please log in". (You can hard-code the value of isLoggedIn for testing.)

Answewr:3
// let totalPromise = new Promise((res,rej)=>{
//     let isLoggedIn = false
//         if (isLoggedIn){
//             res("Welcome back!")
//         }else{
//             rej("Please log in")
//         }
// })

// totalPromise.then((result)=>{
//     console.log(result)
// }).catch((err)=>{
//     console.log(err)
// })


// Section 3

Question:1
// What will be the output of the following code?
// const p = Promise.resolve("Hello");
// p.then(msg => console.log(msg + "!"))
//  .finally(() => console.log("Finished"));

 Answer:1

// Hello!
// Finished

Question:2
// The code below is not handling the rejection properly. Fix it so that the error message is printed:
// const p = new Promise((resolve, reject) => {
//   reject("Something went wrong");
// });
// p.then(result => console.log(result));

Answer:2

// const p = new Promise((resolve, reject) => {
//   reject("Something went wrong");
// });
// p.catch(result => console.log(result));


Question:3
// Create a Promise that rejects with "Network timeout". Handle the rejection using .catch() and also add a .finally() that always prints "Cleanup done".

Answer:3
// new Promise((resolve,reject)=>{
//     reject("Network timeout")
// }).catch((err)=>{console.log(err)})
// .finally(()=>{console.log("Cleanup done")})


// Section 4

Question:1
// Promise.resolve(5)
//   .then(num => num * 2)
//   .then(num => num + 3)
//   .then(num => console.log(num));

Answer:1
//13

Question:2
// The following chain is broken. Fix it so that the final value is printed correctly:
// Promise.resolve(10)
//   .then(value => {
//     return value + 5;
//   })
//   .then(result => console.log(result));


Question:3
// Create a Promise that resolves with the number 4. Chain three .then() calls that each multiply the previous value by 2, then print the final result.
Answer:3
// Promise.resolve(4)
// .then((res1)=>res1*2)
// .then((res2)=>res2*2)
// .then((res3)=>console.log(res3*2))



// Section 5
// What will be the output of this code?
// new Promise((resolve, reject) => {
//   throw new Error("Oops!");
// })
//   .then(result => console.log(result))
//   .catch(err => console.log("Caught:", err.message));

Question:2
// The error is not being caught in the following code. Fix it:
// Promise.resolve("Start")
//   .then(() => "This should not run")
//   .then(msg => {
//     console.log(msg);
//     throw new Error("Something failed");
    
//   })
//   .catch(err=> {console.log(err)});
  

Question:3
// Write a Promise whose executor throws an error using throw. Catch the error and print only the error message.
Answer:3 
// new Promise((res,rej)=>{
//     res("All Good")
    
// }).then((result)=>{
//     console.log(result)
//     throw new Error("something go to wroung")
// }).catch((err)=>{
//     console.log(err)
// })



// Section 6

Question:1
// Fix the issue in this code so that it correctly waits for both Promises:
// const p1 = Promise.resolve("A");
// const p2 = Promise.resolve("B");
// Promise.all(p1, p2).then(console.log);


Question:2
// Create three Promises that resolve after 1s, 2s and 3s with values "One", "Two" and "Three". Use Promise.all to log all three values together only when every Promise has succeeded.

Answer:2 
// const p1 = new Promise((res,rej)=>{
//     setTimeout(()=>{
//         res("One")
//     },1000)
// })
// const p2 = new Promise((res,rej)=>{
//     setTimeout(()=>{
//         res("Two")
//     },2000)
// })
// const p3 = new Promise((res,rej)=>{
//     setTimeout(()=>{
//         res("Three")
//     },3000)
// })

// Promise.all([p1,p2,p3])
// .then((result)=>{console.log(result)})
// .catch((err)=>{console.log(err)
// })


Question:3
// Create two Promises: one resolves after 800ms with "Fast", the other resolves after 2000ms with "Slow". Use Promise.race so that only the value of the faster Promise is printed.

Answer:3
// p1 = new Promise((res,rej)=>{
//     setTimeout(()=>{
//         res("Fast")
//     },800)
// })
// p2 = new Promise((res,rej)=>{
//     setTimeout(()=>{
//         res("slow")
//     },1000)
// })
// Promise.race([p1,p2])
// .then((result)=>{
//     console.log(result)
// })
// .catch((err)=>{
//     console.log(err)
// })


Question:4
// Create three Promises: the first two reject immediately with different error messages, and the third resolves after 1 second with "Success". Use Promise.any to print the successful value.

Answer:4 
// const p1 = new Promise((res,rej)=>{rej("Oops! process has a bug")})
// const p2 = new Promise((res,rej)=>{rej("Oops! process is second bug")})
// const p3 = new Promise((res,rej)=>{res("Hello everyone")})

// Promise.any([p1,p2,p3])
// .then((result)=>{console.log(result)})
// .catch((err)=>{console.log(err)})

Question:5
// Create one Promise that resolves with "Data" and another that rejects with "Error". Use Promise.allSettled and log the full result array that shows the status of both.
// const p1 = new Promise((res,rej)=>{res("Data")})
// const p2 = new Promise((res,rej)=>{rej("Oops! process is second bug")})
// Promise.allSettled([p1,p2])
// .then((result)=>{
//     console.log(result)
// })
// .catch((err)=>{
//     console.log(err)
// })


Question:6
// Create a rejected Promise using Promise.reject with the reason "Something went wrong" and handle it with .catch() to print only the reason.

// const promise1 = Promise.reject("Something went to wrong")
// .catch((err)=>{
//     console.log(err)
// })






