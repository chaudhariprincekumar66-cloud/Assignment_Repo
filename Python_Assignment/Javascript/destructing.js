// Array Destructuring
Question:1
// What is array destructuring in JavaScript? Why do we use it?
Answer:1
// A clean way to extract values from arrays or objects and put them into variables.


Question:2 
// Consider the following array:
// let employee = ["Karan", "IT", 25000, "Ahmedabad"];
// Use array destructuring to extract the employee's name, salary, and city into separate variables without directly accessing array indexes.
Answer:2
// let [name,salary, , city] = employee
// console.log(name)
// console.log(salary)
// console.log(city)


// Skip Values in Array Destructuring

Question:1
// Predict the output:
// let numbers = [10, 20, 30, 40, 50];

// let [first, , third, , fifth] = numbers;

// console.log(first);
// console.log(third);
// console.log(fifth);

Answer:1 
// 10
// 30
// 50

Question:2 
// Find and correct the mistake in the following code to extract the first and third elements
// let fruits = ["Apple", "Mango", "Orange"];

// let [first,third] = fruits;

// console.log(first);
// console.log(third);

Answer:2
// let fruits = ["Apple", "Mango", "Orange"];

// let [first, ,third] = fruits;

// console.log(first);
// console.log(third);


Question:3 
// Given the following array, extract only the first and fourth elements using destructuring:
// let subjects = ["Maths", "Science", "English", "Computer", "Physics"];
// Answer:3 
// let [sub1,,,sub2]= subjects
// console.log(sub1)
// console.log(sub2)


// let product = ["Mobile"];

// let [name,mode ,price = 15000] = product;

// console.log(name);
// console.log(price);


// Swap Variables Using Destructuring

Question:1
// Given three variables a, b, and c, rotate their values using destructuring.
// let a = 10;
// let b = 20;
// let c = 30;

// [c,a,b] = [b,c,a]
// console.log("a",a)
// console.log("b",b)
// console.log("c",c)


Question:2 
// Create a JavaScript program with three variables storing the scores of three players. Rotate their scores so that:

// Player 1 gets Player 3's score.
// Player 2 gets Player 1's score.
// Player 3 gets Player 2's score.
// Use destructuring and display the updated scores.

Answer:2 
// let player1 = "player1";
// let player2 = "player2";
// let player3 = "player3";
// [player1,player2,player3] = [player3,player1,player2]

// console.log(
//     `Player 1 gets ${player1} 
//      player 2 gets ${player2}
//      player 3 gets ${player3}`)


// Rest Operator (...) in Array Destructuring
Question:1 
// What is the rest operator in array destructuring? Why do we use ...?
Answer:1 
// The rest operator (...) in array destructuring collects all remaining elements from an array—after any earlier positional items have been extracted—and bundles them into a new array.


Question:2 
// Predict the output:
// let numbers = [5, 10, 15, 20, 25];

// let [first, second, ...remaining] = numbers;

// console.log(first);
// console.log(second);
// console.log(remaining);
ANswer:2
// 5
// 10
// [ 15, 20, 25 ]


Question:3 
// Find and correct the error in the following code:

// let subjects = ["Maths", "English", "Science", "Computer"];

// let [...remaining, first] = subjects;

// console.log(first);
// console.log(remaining);
Answer:3 

// let subjects = ["Maths", "English", "Science", "Computer"];

// let [first, ...remaining] = subjects;

// console.log(first);
// console.log(remaining);

Question:4 
// Consider the following array:
// let products = ["Laptop", "Mobile", "Tablet", "Keyboard", "Mouse", "Monitor"];

// Use destructuring to:

// Extract the first product as mainProduct.
// Extract the second product as secondaryProduct.
// Store all remaining products in otherProducts.

Answer:4
// let [mainProduct , secondProduct, ...otherProducts] = products

// console.log(mainProduct)
// console.log(secondProduct)
// console.log(otherProducts)


// Object Destructuring
Question:1 
// What is object destructuring in JavaScript? How is it different from array destructuring?
Answer:1 
// Object destructuring is an ES6 feature that lets you unpack properties from an object and assign them to distinct variables in a single, clean statement using curly braces {}.
// Order is matter


Question:2
// let car = {
//     brand: "Toyota",
//     model: "Fortuner",
//     year: 2024
// };

// let { brand, model, year } = car;

// console.log(brand);
// console.log(model);
// console.log(year);

Answer:2
// Toyota
// Fortuner
// 2024

Question:3
// Find and correct the error in the following code
// let employee = {
//     name: "Rohan",
//     salary: 35000,
//     department: "Sales"
// };

// let { employeeName, salary, department } = employee;

// console.log(employeeName, salary, department);

Answer:3

// let employee = {
//     name: "Rohan",
//     salary: 35000,
//     department: "Sales"
// };

// let { name, salary, department } = employee;

// console.log(name, salary, department);



//  Rename Variables in Object Destructuring
Question:1
// What is variable renaming in object destructuring? Why do we use it?
Answer:1 
// Variable renaming (also called aliasing) in object destructuring allows you to unpack a property from an object and assign its value to a variable with a different name than the original property key, using the colon syntax (propertyKey: newVariableName).

Question:2 
// Predict the output
// let user = {
//     name: "Dhruv",
//     age: 24
// };

// let { name: userName, age: userAge } = user;

// console.log(userName);
// console.log(userAge);

Answer:2
// Dhruv
// 24


Question:3 
// Find and correct the error in the following code
Answer:3 
// let product = {
//     name: "Keyboard",
//     price: 1200
// };

// let { name: productName, price } = product;

// console.log(name);
// console.log(price);

Answer:3 
// let product = {
//     name: "Keyboard",
//     price: 1200
// };

// let { name: productName, price } = product;

// console.log(productName);
// console.log(price);

Answer:3
// Keyboard
// 1200



Question:4 
// Consider the following object
// let laptop = {
//     brand: "Lenovo",
//     price: 65000,
//     processor: "Intel i7",
//     ram: "16GB"
// };
// Extract the properties using destructuring and rename them as laptopBrand, laptopPrice, cpu, and memory. Display the values.
Answer:4

// let {brand : laptopBrand, price:laptopPrice, processor:cpu, ram:memory} = laptop

// console.log(laptopBrand)
// console.log(laptopPrice)
// console.log(cpu)
// console.log(memory)

// 65000
// Intel i7
// 16GB




// function total(...nums) {
//     console.log(nums)
    
// }

// (total(10, 20, 30, 40));  // 100

// function show(first, ...others) {
//   console.log(first);    // 10
//   console.log(others);   // [20, 30, 40]
// }

// show(10, 20, 30, 40);

let arr = [10, 20, 30, 40];
let [a, ...rest] = arr;

console.log(a);     // 10
console.log(rest);  // [20, 30, 40]












































































