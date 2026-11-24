Question:1 
// var city = "Surat";
// function display() {
//     var country = "India";
//     console.log(city);
//     console.log(country);
// }
// display();
// Which variable is declared in the global scope?
// Which variable is declared inside the function?
// Can both variables be accessed inside "display()"?
Answer:1 
// ==> city
// ==> country
// ==> yes


Question:2 
// Predict the output:

// var price = 500;
// function calculate() {
//     var tax = 50;
//     console.log(price + tax);
// }
// calculate();
// console.log(price);

Answer:2
// 550
// 500


Question:3
// Identify the scope of each variable:

// var college = "ABC College";
// function student() {
//     var name = "Rahul";
//     var age = 20;
// }
// function teacher() {
//     var subject = "JavaScript";
// }
Answer:3 
// college ==> Global scope
// name ==> functional scope
// age ==> functional scope
// subject ==> functional scope

Question:4 
// What will happen when you execute this code? Explain why.

// function first() {
//     var number = 100;
    
// }
// function second() {
//     console.log(number);
// }
// first();
// second();
Answer:4 
// ReferenceError: number is not defined

Question:5 
// Write a JavaScript program that:

// Declares one variable in the global scope.
// Declares another variable inside a function.
// Prints both variables inside the function.
// Prints the global variable outside the function.

Answer:5
// var name = "prince"
// function greet(){
//     var college = "codinggita"
//     console.log(college)
//     console.log(name)
// }
// greet()
// console.log(name)


Question:6 
// Predict the output:

// var game = "Cricket";
// function play() {
//     console.log("I like " + game);
// }
// play();
// console.log(game);
Answer:6 
// i. I like Cricket
// ii. Cricket

Question:7 
// What will be the output?

// var language = "English";
// function showLanguage() {
//     console.log(language);
// }
// function changeLanguage() {
//     language = "Gujarati";
// }
// showLanguage(); // English
// changeLanguage(); // it change langauge english to Gujarati globally
// showLanguage(); // Gujarati
// console.log(language); // Gujarati


Question:8 
// Find the error, if any:

// function displayMarks() {
//     console.log(marks);
// }

// var marks = 75;
// displayMarks();

// Will this code produce an error? Explain your answer.
ANswer:8 
// 75 
// because marks is global variable, and function call after variable define.

Question:9
// Predict the output:

// var color = "Red";
// function showColor() {
//     var message = "Favorite color: ";
//     console.log(message + color);
// }
// showColor();
// console.log(color);
// console.log(message);
// Which statement causes an error, and why?

Answer:9 
// console.log(message) , give error because message variable is a functional scope.

Question:10 
// Write a program that declares a global variable named "school" with the value "Sunrise School".

// Create two functions:

// "showSchool()" should print the school name.
// "updateSchool()" should change the global variable to "Green Valley School".
// Call both functions in an appropriate order and print the final value of "school".

Answer:10 
// var school = "Sunrise School"
// function showSchool(){
//     console.log(school)
// }
// function updateSchool(){
//     school = "Green Valley School"
//     console.log(school)
// }
// showSchool()
// updateSchool()


Question:11 
// Predict the output:

// function calculateTotal() {
//     var first = 100;
//     var second = 200;
//     console.log(first + second);
// }
// calculateTotal();
// console.log(first);
// Explain the behavior of the last statement.

Answer:11 
// line 173 => print 300
// line 176 => ReferenceError: first is not defined because first is functional scope.

Question:12 
// Find and explain the error:

// function employee() {
//     var salary = 30000;
// }
// employee();
// console.log(salary);
Answer:12 
// ReferenceError: salary is not defined because salary is functional scope.



Question:13
// What will be the output?

// var number = 15;
// function test() {
//     var number = 25;
//     console.log(number);
// }
// test();
// console.log(number);
Answer:13
// line 202 => 25 because variable shadowing 
// line 205 => 15



Question:14 
// Consider this code:

// function calculate() {
//     var result = 40;
//     result = result + 10;
//     console.log(result);
// }
// calculate();
// calculate();
// Answer the following:

// What is the output?
// Is a new local variable created each time the function is called?
// Does the local variable remain accessible after the function finishes executing?

Answer:14
// => 50 , 50
// => Yes
// =>No

Question:15 
// Write a function named "calculateArea()" that:

// Declares a local variable "length" with the value 8.
// Declares a local variable "width" with the value 4.
// Calculates and prints the area of a rectangle.
// Does not make either variable accessible outside the function.

Answer:15 

// function calculateArea(){
//     var lenght = 8;
//     var width = 4;
//     console.log(lenght*width)
// }

// calculateArea()


Question:16 
// Predict the output:

// if (10 > 5) {
//     var result = "Success";
// }
// console.log(result);
// Explain why "result" is accessible outside the "if" block.

Answer:16 
// because var is ignore block scope it follow functional scope show it print output outside block scope.

Question:17 
// What will be printed?

// var number = 1;
// if (true) {
//     var number = 2;
// }
// console.log(number);
// Why does the output differ from what you might expect if the block had its own scope?

Answer:17 
// output is 2 beacause var ignore block scope therefore number reassign value 2.


Question:18 
// Predict the output:

// var message = "Start";
// {
//     var message = "End";
// }
// console.log(message);
// Does the standalone block create a separate scope for "var"?
//No. In JavaScript, a standalone block ({ ... }) does not create a new scope for variables declared with var—var is function-scoped or globally scoped (not block-scoped). Because this code runs outside a function, both var message declarations refer to the same global variable.




Question:19 
// Find the output and explain the variable's scope:

// if (false) {
//     var result = 100;
// }
// console.log(result);
// Does the condition being "false" prevent the "var" declaration from being hoisted?

Answer:19 
// Hoisting happens before any code executes (and before any if conditions are evaluated). Even if an if block is guaranteed never to run, any var declaration inside it is still hoisted to the enclosing function or global scope.


Question:20 
// Rewrite the following code so that the variable "secret" cannot be accessed outside the "if" block. Use a variable declaration that supports block scope.

// if (true) {
//     var secret = "Hidden";
// }
// console.log(secret);
// Explain why your solution works.
Answer:20
// because if condition exicute.


Question:21 
// Predict the complete output:

// for (var number = 2; number <= 6; number += 2) {
//     console.log(number);
// }
// console.log("Final:", number);
// Explain why "number" can be accessed after the loop.

Answer:21 
// 2 , 4 , 6 , Final:8


Question:22 
// What will be printed?

// var count = 10;
// for (var count = 1; count <= 3; count++) {
//     console.log(count);
// }
// console.log("Count:", count);
// Explain what happens to the original value of "count".
Answer:22 
// 1 , 2 , 3 , Count:4


Question:23 
// Predict the output:

// var i = 5;
// while (i > 2) {
//     console.log(i);
//     i--;
// }
// console.log("After loop:", i);
// Is "i" accessible after the loop? Why?

Answer:23 
// 5 , 4 , 3 , After loop:2

Question:24 
// Find the error, if any:

// for (var item = 1; item <= 3; item++) {
//     console.log("Item:", item);
// }
// console.log("Last item:", item);
// Does the final statement cause an error? What value does "item" contain?
Answer:24 
// Item:1 , Item:2, Item:3 ,Item:4


Question:25 
// Rewrite the following loop so that the loop variable is not accessible outside the loop. Use a declaration that provides block scope.

// for (var step = 1; step <= 4; step++) {
//     console.log(step);
// }
// console.log(step);
// Explain the difference between your solution and the original code.
Answer:25
// for (let step = 1; step <= 4; step++) {
//     console.log(step);
// }
// console.log(step);


// var is ignore to block scope and let is a block scope show it is not exccessible outside block.

Question :26
// Predict the output:

// function calculate() {
//     for (var number = 1; number <= 3; number++) {
//         console.log(number * 10);
//     }
//     console.log("Final:", number);
// }
// calculate();
// Explain why "number" is accessible after the loop but not outside the function.
Answer:26 
// because var is a functional scope not a block scope. Therefore it is exccessible after for loop but not after functional scope.



Question:27 
// Identify which statements cause errors:

// function student() {
//     for (var marks = 60; marks <= 80; marks += 10) {
//         console.log(marks);
//     }
//     console.log(marks);
// }
// student();
// console.log(marks);
// Explain your answer for each occurrence of "marks".

Answer:27 
// function student() {
//     for (var marks = 60; marks <= 80; marks += 10) {
//         console.log(marks);// 60 , 70 , 80
//     }
//     console.log(marks); //90
// }
// student();
// console.log(marks); // refference error


Question:28 
// Predict the output:

// function test() {
//     var value = 5;
//     while (value < 8) {
//         console.log(value);
//         value++;
//     }
//     console.log("Final value:", value);
// }
// test();
// How many times does the loop execute?

Answer:28 
// three times 


Question:29 
// Find and explain the error:

// function calculate() {
//     for (var i = 1; i <= 2; i++) {
//         console.log(i);
//     }
// }
// console.log(i);
// calculate();
// Why does the order of these statements matter?

Answer:29 
// because line 453 give error before function calling.


Question:30 
// Write a function named "printNumbers()" that:

// Uses a "for" loop to print numbers from 1 to 5.
// Declares the loop variable using "var".
// Prints the loop variable again after the loop, inside the function.
// Demonstrates that the loop variable cannot be accessed outside the function.
// Write the function call and the statement that attempts to access the variable outside the function. Explain the expected error.

Answer:30 

// function printNumber(){
//     for (var i = 1; i<=5; i++){
//         console.log(i)
//     }
//     console.log(i)
// }
// printNumber()

// ==> give Refference error 

Question:31 
// Predict the output:

// console.log(score);
// var score = 90;
// console.log(score);
// Explain why the first statement does not produce a "ReferenceError".
Answer:31 
// because hoisting make declaration before all console.log() therefore it give undefined.


Question:32 
// What will be the output?

// var a = 10;
// function test() {
//     console.log(a);
//     var a = 20;
//     console.log(a);
// }
// test();
// Why doesn't the first "console.log()" print the global value of "a"?

Answer:32 
// Even though a global a (10) exists outside test(), JavaScript scans the entire test() function during its creation/hoisting phase and finds a local var a declaration inside it



Question:33 
// Identify which statements produce "undefined" and explain why:

// console.log(first); // undefined because hoisting transform first into initialisation
// console.log(second); // undefined
// var first = 100;
// var second = 200;
// console.log(first); // 100
// console.log(second); // 200


Question:34 
// Predict the output:

// function calculate() {
//     console.log(total);
//     var total = 50;
//     console.log(total);
// }
// calculate();
// Rewrite the code in a way that represents how the variable declaration is handled during hoisting.

Answer:34 
// function calculate() {
//   var total; // declaration hoisted to the top of calculate() with value undefined
//   console.log(total); // undefined
//   total = 50; // assignment stays in place
//   console.log(total); // 50
// }

// calculate();


Question:35 
// Find and explain the issue:

// var price = 100;
// function showPrice() {
//     console.log(price);
//     var price = 500;
// }
// showPrice();
// console.log(price);
// Answer the following:

// What does the first "console.log()" inside the function print?
// What does the final "console.log()" print?
// How does hoisting affect the local variable "price"?


Answer:35

// var price = 100;
// function showPrice() {
//     console.log(price); // undefined
//     var price = 500; //hoisting transform it into var price; (initialization) 
// }
// showPrice();
// console.log(price); // 500


Question:36 
// Predict the output:

// sayHello();
// function sayHello() {
//     console.log("Hello from CodingGita");
// }
// Explain why this works even though the function is called before it is written.

Answer:36 
// When sayHello() runs on the first line, the function is already defined and callable, so it logs "Hello from CodingGita" without any error.


Question:37 
// What will be the output? Explain the difference from a normal var variable.

// display();
// function display() {
//     console.log("Function is hoisted completely");
// }

// it give output "Function is hoisted completely", normal var variable transform into declaration part from hoisting.

Question:38 
// Find and explain the issue (if any):

// greet();
// var greet = function() {
//     console.log("Hi");
// };
// Why does this behave differently from a function declaration?

Answer:38 
// Variable hoisting only: During the creation phase, var greet is hoisted and initialized to undefined. The anonymous function (function() { console.log("Hi"); }) is not hoisted—it stays where it is written and is only assigned to greet during execution. and it is work as normal variable define.


Question:39 
// Predict the output:

// console.log(typeof myFunc);
// function myFunc() {
//     return "I am hoisted";
// }
// console.log(myFunc());

Answer:39
// function
// I am hoisted

Question:40 
// Write a small program that:

// Calls a function before its declaration.
// The function prints a message using a global variable.
// Demonstrates that the entire function (name + body) is available due to hoisting.

Answer:40 
// var message= "Hello everyone"
// hello()
// function hello(){
//     console.log(message)
// }

Question:41 
// Predict the output and explain the lookup process:

// var institute = "CodingGita";
// function department() {
//     var dept = "CSE";
//     function batch() {
//         var year = 2025;
//         console.log(year); // 2025
//         console.log(dept); // CSE
//         console.log(institute); // Codinggita
//     }
//     batch();
// }
// department();

Question:42
// What will happen when this code runs? Explain using the scope chain.

// var globalVar = "I am global";
// function outer() {
//     var outerVar = "I am outer";
//     function inner() {
//         console.log(globalVar);
//         console.log(outerVar);
//         console.log(innerVar); // this line
//     }
//     inner();
// }
// outer();

Answer:42 
// I am global
// I am outer
// ReferenceError: innerVar is not defined
// first find value in current scope after it go to outerside sequaencely and find value.

Question:43 
// Identify which variables are accessible inside deep() and which are not:

// var a = 1;
// function level1() {
//     var b = 2;
//     function level2() {
//         var c = 3;
//         function deep() {
//             console.log(a, b, c);
//         }
//         deep();
//     }
//     level2();
// }
// level1();

Answer:43 
// all are accessible

Question:44 
// Predict the output:

// var x = "global";
// function first() {
//     var x = "first";
//     function second() {
//         console.log(x);
//     }
//     second();
// }
// first();
// console.log(x);
// Explain why the value of x changes depending on the location of console.log.


Answer:44 
// first
// global
// because console.log() access variable value current scope to outerscope, if it change it position then also change position of current scope.


Question:45 
// Write a nested function structure (at least 3 levels) that prints:

// A variable from the innermost function
// A variable from the middle function
// A variable from the outermost function / global scope
// Demonstrate the scope chain clearly.

Answer:45 
// var name = "prince"
// function surname(){
//     var sur = "chaudhari"
//     function city(){
//         cit = "Mandar";
//         function laptop(){
//             var lap = "Victus";
//             console.log(name)
//             console.log(sur)
//             console.log(cit)
//             console.log(lap)
//         }
//         laptop()
//     }
//     city()
// }
// surname()

Question:46
// Predict the output:

// var score = 50;
// function test() {
//     var score = 90;
//     console.log(score);
// }
// test();
// console.log(score);
// Explain what “shadowing” means in this example.

Answer:46 
// javascript look for score at current scope and if it find score at current scope then it hide outerscope value it called shadowing.


Question:47 
// What will be printed?

// var name = "Global Name";
// function show() {
//     var name = "Local Name";
//     console.log(name);
// }
// show();
// console.log(name);
// Does the local variable permanently change the global one? Why or why not?

Answer:47 
//No, because shadowing hide Global scope for local scope variable not for every variable if we print name outside function it give value of global variable.


Question:48 
// Find the output and explain:

// var value = 10;
// function update() {
//     value = 20;          // no var
//     console.log(value);
// }
// update();
// console.log(value);

Answer:48 
// if keyword is not use before local variable then it treat as reassign value of global variable and take place of global variable.


Question:49 
// Predict the complete output:

// var color = "Blue";
// function changeColor() {
//     var color = "Red";
//     console.log("Inside:", color);
// }
// changeColor();
// console.log("Outside:", color);

Answer:49 
// Inside: Red
// Outside: Blue


Question:50 
// Write a program that demonstrates variable shadowing:

// Declare a global variable marks = 70.
// Inside a function, declare another variable marks = 95.
// Print both values (inside and outside the function) so the difference is clear.

Answer:50 
// var marks = 70
// function local(){
//     var marks = 95 
//     console.log(marks)
// }
// local()
// console.log(marks)


Question:51 
// Predict the output:

// function outer() {
//     var teacher = "Kartik Sir";
//     function inner() {
//         var student = "Jenil";
//         console.log(student);
//         console.log(teacher);
//     }
    
//     inner();
// }
// outer();
// Can you access teacher or student outside outer()? Explain.

Answer:51
// No, because all the variable are functional scope therefore its not accessible outside function
