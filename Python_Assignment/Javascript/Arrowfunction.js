// Assignment- Arrow Functions in JS
// Section 1 => What Are Arrow Functions?
Question:1 
// Guess the output of the following code:
// const greet = () => {
//     console.log("Hello Students!");
// };
// greet();

Answer:1 
// Hello Students!

Question:2 
// Debug the following code and correct it so that it works properly:
// function welcome = () => {
//     console.log("Welcome to JavaScript");
// }
// welcome();

Answer:2 
// welcome = () => {
//     console.log("Welcome to JavaScript");
// }
// welcome();

Question:3 
// What is an arrow function? How is it different in appearance from a normal function?
Answer:3 
// An Arrow Function is a shorter and simpler way to write a function in JavaScript.

// We use the arrow symbol => to create an arrow function.

Question:4 
// Write an arrow function named sayHello that prints "Hello Students!" when called.
Answer:4
// sayHello = () => {
//     console.log("Hello students!")
// }
// sayHello()

Question:5 
// Convert the following normal function into an arrow function:
// function introduce() {
//     console.log("I am learning arrow functions");
// }

Answer:5 
// introduce = () => {
//     console.log("I am learning arrow function");
// }
// introduce()


// Section 2 => Arrow Function Syntax
Question:1 
// Guess the output of the following code:
// const add = (a, b) => {
//     console.log(a + b);
// };
// add(15, 25);
Answer:1 
// 40

Question:2 
// Debug the following code:
// const multiply = a, b => {
//     console.log(a * b);
// };
// multiply(4, 5);

Answer:2 
// const multiply = (a, b) => {
//     console.log(a * b);
// };
// multiply(4, 5);

Question:3 
// Explain the basic syntax of an arrow function and mention the purpose of each part (const, parameters, =>, and {}).
Answer:3 
// const functionName = (parameters) => {
//     // Function body
// };
// functionname() // function calling

Question:4 
// subtract = (a,b) => a-b
// console.log(subtract(5,4))

Question:5 
// Create an arrow function that accepts three numbers and prints their sum. Call the function with values of your choice.
Answer:5 
// sum = (a,b,c) => a+b+c
// console.log(sum(5,5,5,))


// Section 3 => Arrow Functions with Different Parameters
Question:1 
// Guess the output of the following code:
// const square = num => {
//     console.log(num * num);
// };
// square(6);
Answer:1 
// 36

Question:2 
// Debug the following code:
// const greet = name =>{
//     console.log("Hello " + name);
// };
// greet("Rahul");


Question:3 
// When are parentheses around parameters optional in an arrow function? When are they compulsory?
Answer:3 
// if number of variables is one then we not need to use parentheses but if number of variables is greater than one then we need to use parentheres.

Question:4 
// message = () => {
//     console.log("Learning Javascript is fum!")
// }
// message()

// Section 4 => Arrow Function with Return
Question:1 
// Guess the output of the following code:
// const multiply = (a, b) => {
//     return a * b;
// };
// console.log(multiply(7, 8));
Answer:1
//56

Question:2
// Debug the following code:
// const divide = (a, b) => {
//     a / b;
// };
// console.log(divide(20, 5));
ANswer:2 
// const divide = (a,b) => {
//     return a/b;
// };
// console.log(divide(5,9))

Question:3 
// What is the purpose of the return keyword in an arrow function? What happens if we forget to write return inside curly braces?
Answer:3 
// if we not use console.log() inside arrow function then we use return statement for returning output if we use return key word then also we requare to console.log (function name).

Question:4 
// Write an arrow function that accepts a number and returns its square.
// const square = (num) => {
//     return num**2
// }
// console.log(square(2))

Question:5 
// Write an arrow function that accepts marks as a parameter and returns "Pass" if marks are greater than or equal to 40, otherwise returns "Fail".
Answer:5 
// const result = (marks) =>{
//     if (marks>=40){
//         return "pass"
//     }else{
//         return "fail"
//     }
// }
// console.log(result(56))

// Section 5 => Implicit Return (Short Arrow Function)
Question:1 
// Guess the output of the following code:
// const double = num => num * 2;
// console.log(double(12));
Answer:1 
// 24

Question:2 
// Debug the following code:
// const add = (a, b) => return a + b;
// console.log(add(10, 15));

Answer:2 
// const add = (a,b) => {return a+b}
// console.log(add(5,6))

Question:3 
// What is implicit return in arrow functions? How is it different from using curly braces and the return keyword?
Answer:3 
// implicite function it give return without return key word and curly brackets.

Question:4 
// Convert the following arrow function into an implicit return (short) form:
// const square = (num) => {
//     return num * num;
// };

Answer:4 
// const square = num => num*num
// console.log(square(5))


Question: 5 
// avg = (a,b) => (a+b)/2
// console.log(avg(2,6))

// Section 6 => Returning an Object in Arrow Functions

Question:1 
// Guess the output of the following code:
// const getStudent = () => ({
//     name: "Rahul",
//     age: 20
// });

// console.log(getStudent());
Answer:1 
// { name: 'Rahul', age: 20 }

Question:2 
// Debug the following code:
// const getStudent = () => {
//     name: "Rahul",
//     age : 20
// };
// 
// console.log(getStudent());
// Answer:2 
// const getStudent = () => ({
//     name: "Rahul",
//     age : 20
// });

// console.log(getStudent());


Question:3 
// Why do we need to wrap an object in parentheses () when using implicit return in an arrow function?
Answer:3 


Question:4 
// Write an arrow function named createBook that returns an object containing title and author properties.
ANswer:4 
// parentheses tells JavaScript that { id: 101, name: "Krishna" } is an object expression to return—not a block body

Question:5 
// Convert the following function into an arrow function that returns an object using implicit return:

// function getUser() {
//     return {
//         id: 101,
//         name: "Krishna"
//     };
// }

Answer:5 
// getUser = () => ({
//     id: 101,
//     name : "Krishna"
// });
// console.log(getUser())


// Section 7 => Arrow Functions with Default Parameters
Question:1 
// Guess the output of the following code:
// const greet = (name = "Guest") => {
//     console.log("Hello " + name);
// };

// greet();
// greet("Arjun");

Answer:1 
// Hello Arjun

Question:2 
// Debug the following code:
// const greet = (name = "Guest") {
//     console.log("Hello " + name);
// };

// greet();

Answer:2 
// const greet = (name = "Guest")=> {
//     console.log("Hello " + name);
// };

// greet();

Question:3 
// What are default parameters in an arrow function? When does the default value get used?
Answer:3 
// when we are not giving any argument then function access value that define in function declaration it called default parameter.

Question:4 
// Write an arrow function named welcome that accepts a parameter name with a default value of "Student" and prints "Welcome, [name]!".
Answer:4 
// welcome = (name = "student")=> "welcome "+name+"!"
// console.log(welcome())


Question:5 
// Create an arrow function that accepts two parameters: a and b, where b has a default value of 10. The function should return the sum of a and b.
Answer:5 
// sum = (a,b=10)=> a + b
// console.log(sum(5))


// section 8 => Arrow Functions with Array Methods
// A. forEach()

Question:1 
// Guess the output of the following code:
// const numbers = [10, 20, 30, 40];

// numbers.forEach(num => {
//     console.log(num);
// });

Answer:1

// 10
// 20
// 30
// 40

Question:2 
// Debug the following code:
// const numbers = [5, 10, 15];

// numbers.forEach(num {
//     console.log(num * 2);
// });
Answer:2 
// const numbers = [5, 10, 15];

// numbers.forEach(num => {
//     console.log(num * 2);
// });


Question:3 
// What is the purpose of the forEach() method? Does it return a new array?
ANswer:3 
// forEach method exccess all element of array. it is not change original array.

Question:4 
// Write a program using forEach() to print each element of the following array:
Answer:4 
// const fruits = ["Apple", "Banana", "Mango"];
// fruits.forEach(str => {console.log(str)})

Question:5 
// Use forEach() to print the square of every number in the array [2, 4, 6, 8].
Answer:5
// arr = [2, 4, 6, 8];
// arr.forEach(num => {console.log(num**2)})

Question:6 
// Given the following array of students:
// const students = [
//     { name: "Jenil", marks: 85 },
//     { name: "Krishna", marks: 92 },
//     { name: "Arjun", marks: 78 },
//     { name: "Rahul", marks: 95 }
// ];
// Use forEach() to print each student’s name along with their marks in this format:
// Jenil scored 85 marks

// students.forEach(obj => {
//     console.log(obj.name ," scored ",obj.marks," marks")
// })

Question:7 
// Given the following cart data:
// const cart = {
//     id: 101,
//     items: [
//         { product: "Laptop", price: 45000, quantity: 1 },
//         { product: "Mouse", price: 800, quantity: 2 },
//         { product: "Keyboard", price: 1500, quantity: 1 }
//     ]
// };

// cart.items.forEach(obj => {
//     let totalPrice = (obj.price)*(obj.quantity);
//     console.log("total price of ",obj.product," = ",totalPrice)
// })


// B. map() //
Question:1 
// Guess the output of the following code:
// const numbers = [1, 2, 3, 4];

// const squares = numbers.map(num => num * num);

// console.log(squares);

Answer:1 
// [ 1, 4, 9, 16 ]

Question:2 
// Debug the following code:
// const numbers = [10, 20, 30];

// const result = numbers.map(num =>  num + 5);

// console.log(result);


Question:3
// What is the difference between map() and forEach()?
// let arr = [1,2,3,4,5,6,7,8,9]

// let result = arr.map(num => num>0)
// console.log(result)
// output ==>>[
//   true, true, true,true, true, true,true, true, true] // it means map chack condition and give boolian value.
// let result1 = arr.forEach(num => num>0)
// console.log(result1) // output ==>> undefine, because forEach access all element of array and what we want to output that we aceess. it's output is not a array.


Question:4
// Write a program using map() to create a new array where each number in [5, 10, 15, 20] is increased by 10.
Answer:4 
// arr =[5, 10, 15, 20]
// result = arr.map(num => num+10)
// console.log(result)

Question:5 
// Use map() to convert the array of names ["rahul", "krishna", "arjun"] into an array of uppercase names.
Answer:5 
// names = ["rahul", "krishna", "arjun"];
// upperName = names.map(str => str.toUpperCase())

// console.log(upperName)

Question:6 
// Given the following array of movies:
const movies = [
    { title: "Inception", rating: 8.8 },
    { title: "Interstellar", rating: 8.6 },
    { title: "The Dark Knight", rating: 9.0 },
    { title: "Tenet", rating: 7.5 }
];

let result = movies.map(obj => obj.title.toUpperCase()  
)
console.log(result)


Question:7 
// Given the following array of students:
const students = [
    { name: "Jenil", marks: 85 },
    { name: "Krishna", marks: 92 },
    { name: "Arjun", marks: 78 },
    { name: "Rahul", marks: 95 }
];
// Use map() to create a new array of objects where each student gets 5 bonus marks. The new objects should contain name and updatedMarks.
Answer:7 
let newArr = students.map(obj => ({
    name: obj.name,
    updatedMarks : obj.marks + 5
    
}))

console.log(newArr)











