Question:1 
// Create variables itemName, quantity, and price. Calculate the total amount and print the following message using a template literal:
Answer:1
// let itemsName = "Laptop"
// let quantity = 3
// let price = 100000

// console.log(`You purchase ${quantity} notebooks at Rs. ${100000} each. Total amount: Rs. ${100000*quantity}`)


Question:2 
// Create variables principal, rate, and time. Calculate simple interest using the formula:

// SI = (Principal × Rate × Time) / 100
Answer:2 
// let principal = 1000;
// let rate = 5;
// let time = 2;
// console.log(`Simple interest = ${(principal*rate*time)/100}`)


Question:3 
// Write a JavaScript program that stores a university notice in a multiline string and displays it in the following format:
Answer:3 
// console.log(
// `IMPORTANT NOTICE
// ----------------
// Examination starts from 15 January.
// Students must carry their ID cards.
// Report 30 minutes before the exam.`)


Question:4 
// Predict the output of the following code
// let product = "Smartphone";
// let price = 25000;

// let html = `
// <div>
//     <h2>${product}</h2>
//     <p>Price: Rs. ${price}</p>
// </div>
// `;

// console.log(html);

Answer:4

//<div>
 //   <h2>Smartphone</h2>
  //  <p>Price: Rs. 25000</p>
//</div>

Question:5
// Create an object car with properties brand, model, and year. Display all its details in a single sentence using a template literal.
Answer:5 
const car = {
    brand : "TATA",
    model : "GH56UI",
    year : 2026
}

console.log(`Car's brand name ${car.brand} model name ${car.model} year name ${car.year}`)




let student = {
  name: "Jenil",
  marks: {
    math: 90,
    physics: 88
  }
};

let { name } = student;

// console.log(math, physics); // 90 88
console.log(name)













