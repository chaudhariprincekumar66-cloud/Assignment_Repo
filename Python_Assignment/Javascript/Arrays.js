// # 1. What Is an Array?
// Question:1 What is the definition of an array in JavaScript?
Answer:1 
// An array is an ordered collection of values.
// Each value has a unique index (position).
// Index always starts at 0.


// Question:2 What is the technical term for the position of a value inside an array?
Answer:2
// index

Question:3 
// At which number does the index of an array always start?
Answer:3 
// 0 

Question:4 
// Given the array var numbers = [10, 20, 30, 40];, what value is stored at index 2?
ANswer:4 
// 30

Question:5 
// For the same array var numbers = [10, 20, 30, 40];, what is the index of the number 40?
Answer:5
// 30


// # 2. Creating Arrays
Question:1 
// What are the two ways mentioned in the notes to create an array in JavaScript?
ANswer:1 
// first method==>
    // var arr = [1,2,3,4,5]
// second method==>
// var arr = new Array(1,2,3,4,5)


Question:2 
// Which method of creating an array is recommended by the notes?
Answer:2 
// var arr = [1,2,3,4,5]

Question:3 
// Write the syntax to create an array named students containing the names "Jenil", "Mahir", "Priyesha", and "Yashvi" using the recommended method.

Answer:3 
// var students= ["Jenil","Mahir","Priyesha","Yashvi"]

Question:4 
// Write the syntax to create an array named marks containing 85, 90, and 78 using the Array constructor.
Answer:4 
// var  marks = [85,90,78]

Question:5 
// What keyword is used when instantiating an array using the constructor approach?
Answer:5 
//New


// # 3. Accessing Values in an Array

Question:1 
// What do you use to access a specific value stored in an array?
Answer:1 
// indexing

Question:2 
// Given var students = ["Jenil", "Mahir", "Priyesha"];, what does console.log(students[0]); output?
Answer:2 
// Jenil

Question:3 
// For the same array, what does console.log(students[2]); output?
ANswer:3 
// Priyasha

Question:4 
// What value does JavaScript return if you attempt to access an index that does not exist (such as students[10])?
Answer:4 
// undifine

Question:5 
// Write a line of code to log the first element of an array named colors.
Answer:5 
// var colors = ["RED","YELLOW","BLUE","BLACK"]
// console.log(colors[0])


// # 4. Updating Values

Question:1 
// How do you update a specific value inside an existing JavaScript array?
Answer:1 
// var arr = [12,25,36,98]
// arr[2] = 55
// console.log(arr)

Question:2 
// Given var marks = [80, 75, 90];, what code would you write to change the second element (75) to 95?
Answer:2 
// var marks = [80, 75, 90];
// marks[1]= 95;
// console.log(marks)

Question:3 
// After executing the update from the previous question, what will console.log(marks); output?
Answer:3 
// [80, 95, 90 ]

Question:4 
// True or False: You need to use a special built-in method like update() to change an array element's value.
Answer:4
// No 

Question:5 
// Can you update a value at an index that is currently outside the bounds of the array? What happens if you assign a value to a much higher index?
Answer:5 
// The array automatically expands so its length becomes index + 1, the value is stored at that index, and any skipped indices in between are left as empty slots (creating a sparse array). Reading those empty slots evaluates to undefined.
// var arr = [10,20];
// arr[5] = 60;

// console.log(arr)
// output ==> [ 10, 20, <3 empty items>, 60 ]

// # 5. Array Length
Question:1
// What is the name of the built-in property available on every JavaScript array that tells you how many items it contains?

Answer:1 
// length

Question:2 
// Given var arr = [1, 2, 3, 4];, what does console.log(arr.length); output?
Answer:2 
// 4 

Question:3 
// If an array is empty (contains no elements), what is its length property equal to?
Answer:3 
// var arr = [];
// console.log(arr.length)
// 0

Question:4 
// Why is the length property particularly useful when working with arrays?
Answer:4 
// if array has greater number of elements then we easily find how many number of elements in array.

Question:5 
// Is length a function call (requiring parentheses ()) or a property?
Answer:5 
// No

// # 6. Looping Through Arrays
Question:1 
// What are the two types of loops demonstrated in the notes for iterating through an array?
Answer:1 
// for loop , while loop, for...of loop

Question:2 
// In a standard for loop, what condition is typically used to ensure the loop stops before going out of bounds? (i < ...)

Answer:2 
// arr.length

Question:3 
// In the while loop example, where is the increment step (i++) placed relative to the array access statement?
Answer:3 
// in while loop,

Question:4 
// Write a for loop structure that prints every element of an array named students.
Answer:4 
// var students = ["prince","chintu","manoj"]
// var i = 0
// while(i<=students.length-1){
//     console.log(students[i])
//     i++
// }

Question:5 
// What happens if your loop condition  uses <=incorrectly instead of < alongside students.length when accessing elements?
Answer:5 
// if elements in array are less than range of i then it print undefine for not found elements , and if elements in array are greater than range then it print element from index 0 to i.

Question:6 
// Write a for...of loop that prints every element of an array named subject.
Answer:6 
// var arr = [1,2,3,4,5,6]
// for (const ele of arr){
//     console.log(ele)
// }

Question:7 
// What is the main advantage of using a for...of loop over a traditional for loop when you only need the values (and not the indices)?
Answer:7 
//not to requaire to improve value of i or variable.

Question:8 
// Given const colors = ["Red", "Blue", "Green"];, what will the following code output?
// var colors = ["Red", "Blue", "Green"];
//     for (const color of colors) {
//         console.log(color,indexOf(color));
// }

Answer:8 
//ReferenceError: indexOf is not defined





// # 7. Adding Elements to Arrays

Question:1 
// Which method is used to add an element at the end of an array?
Answer:1 
// push() method

Question:2 
// Which method is used to add an element at the beginning of an array?
Answer:2 
// unshift() method

Question:3 
// Given let nums = [1, 2, 3];, write the code to add 4 at the end using the appropriate method. What will console.log(nums); show after that?
Answer:3 
// let nums = [1, 2, 3];
// nums.push(4)
// console.log(nums)


Question:4
// Continuing from the previous question, write the code to add 0 at the beginning. What will the final array look like?
ANswer:4 
// let nums = [1, 2, 3];
// nums.unshift(0)
// console.log(nums)

Question:5 
// True or False: push() and unshift() both modify the original array (they are mutating methods).
Answer:5 
// true


// # 8. Removing Elements
Question:1 
// Which method removes the last element of an array?
Answer:1 
// pop method

Question:2
// Which method removes the first element of an array?
Answer:2 
// shift 

Question:3 
// Given let nums = [100, 200, 300, 400, 500];, what does nums.pop(); do, and what will the array contain after calling it?
Answer:3 
// let nums = [100, 200, 300, 400, 500];
// nums.pop();
// console.log(nums)
// [ 100, 200, 300, 400 ]

Question:4 
// After the previous operation, what does nums.shift(); do, and what will the remaining array contain?
Answer:4 
// let nums = [100, 200, 300, 400, 500];
// nums.shift()
// console.log(nums)
// [ 200, 300, 400, 500 ]

Question:5 
// Do pop() and shift() return the removed element, or do they only modify the array?
Answer:5 
// No, return removed elements


// # 9. Searching in Arrays
Question:1 
// What does the indexOf() method return when the searched value is found in the array?
Answer:1 
// it give index value of array 

Question:2 
// What does indexOf() return when the value is not present in the array?
Answer:2 
// -1 

Question:3 
// Given const names = ["Jenil", "Mahir", "Arjun"];, what does console.log(names.indexOf("Mahir")); output?
Answer:3 
// 1

Question:4 
// For the same array, what does console.log(names.indexOf("Krishna")); output?
Answer:4 
// -1 

Question:5 
// Write a line of code that finds the index of "Priyesha" in an array named students.
Answer:5 
// var students = ["A" ,"priyansh","B","C"]
// console.log(students.indexOf("priyansh"))


// # 10. Array with Different Data Types
Question:1 
// Can a JavaScript array store values of different data types (e.g., number, string, boolean, null) in the same array?
Answer:1 
// yes 

Question:2 
// Write the syntax to create an array named data that contains a number, a string, a boolean, and null.
Answer:2 
// var data = [100, null, true, "hello"]

Question:3 
// How can you check the data type of each element in such an array?
ANswer:3 
// var data = [100, null, true, "hello"];
// for (const ele of data){
//     console.log(typeof(ele))
// }

Question:4
// Given const data = [100, "Hello", true, null];, what does typeof data[0] return?
Answer:4 
// int

Question:5 
// What does typeof data[2] return for the same array?
Answer:5 
// string 


// # 11. Array of Arrays (Matrix) – 2D Arrays
Question:1 
// Create a 4×2 matrix and print all elements of the second column.
Answer:1 
// var arr = [ [1,2],
//             [3,4],
//             [5,6]]

// for (const ele of arr){
//     console.log(ele[1])
// }

Question:2 
// Given this matrix of student marks, print only the marks of the third student:
Answer:2 
// const marks = [
//     [85, 90, 78],
//     [70, 75, 80],
//     [88, 82, 95],
//     [60, 65, 70]
// ];

// for(const ele of marks[2]){
//     console.log(ele)
// }


Question:3
// Write code to find and print the total number of elements present in a 3×4 matrix.
Answer:3 
// var arr = [ [1,2,3,6]
//             [4,5,6,8]
//             [7,8,9,4]]

// for(var i = 0; i<=arr.length-1; i++){
//     console.log(arr[i])
// }

Question:4 
// Create a 3×3 matrix filled with numbers 1 to 9. Then update the center element (index [1][1]) to 0 and print the matrix.
Answer:4 
// var arr  = [
//     [1,2,3],
//     [4,5,6],
//     [7,8,9]
// ]
// arr[1][1] = 0
// console.log(arr) //[ [ 1, 2, 3 ], [ 4, 0, 6 ], [ 7, 8, 9 ] ]

Question:5 
// Access and print the element that is present at the first row and last column of any 3×3 matrix you create.
Answer:5 
// var arr  = [
//     [1,2,3],
//     [4,5,6],
//     [7,8,9]
// ]
// console.log(arr[0][2])


// ## # 12. Real-World Example
// const marks = [
//     [85, 90, 92], // Jenil
//     [70, 75, 80], // Arjun
//     [88, 82, 89]  // Krishna
// ];

// for (let i = 0; i < marks.length; i++) {
//     const studentMarks = marks[i];
//     const total = studentMarks[0] + studentMarks[1] + studentMarks[2];
//     const avg = total / 3;
//     console.log("Student " + (i + 1) + " average: " + avg);
// }
// 1. ==> marks[i] represent elements of array.
// 2. ==> for genralise
// 3. ==> give average marks NaN


// ## # 13. Common Mistakes
Question:1 
// What does the following code output?
// const arr = [10, 20, 30];
// console.log(arr[3]);
Answer:1 
// undefined

Question:2 
// Why is this code considered wrong?
// var arr = [1,2,3,4]
// arr[arr.length] = 10

Answer:2 
// it give output undefined because length is greater one digit to last index value.


Question:3 
// Correct the above code so that 40 is properly added at the end of the array on the place of 30:
// let arr = [10, 20, 30];
// arr[arr.length] = 40;

answer:3
// arr[arr.length-1] = 40;
// console.log(arr)

Question:4 
// What is a “sparse array”? Give one example of how it can be created accidentally.
Answer:4 
// var arr = [20,30,80]
// arr[8]=50
// console.log(arr)
// [ 20, 30, 80, <5 empty items>, 50 ]

Question:5 
// True or False: Accessing an invalid index throws an error in JavaScript.
Answer:5 
//false

Question:6 
// What is the difference between an array and an object in JavaScript? (One key difference)
Answer:6 
// Arrays store ordered collections accessed by numeric indices (0, 1, 2, ...) and come with a built-in length property plus array-specific methods like push(), pop(), shift(), and unshift().

// Objects store unordered or structured data as named key–value pairs (properties), where keys are typically strings or symbols (e.g., student.name or student["name"]).

//for example <==>
//accessing value from array
// var arr = [1,2,3,4]
// console.log(arr[3])

// accessing value from object
// var object = {
//     name: "prince",
//     age:18,
//     language : "English"
// }
// console.log(object.name)



// # 14. Practice Exercises

Question:1 
// Given the array:
// const numbers = [12, 7, 18, 25, 4, 9, 30];
// Print only the even numbers using a loop.
Answer:1 
// for (var i = 0; i<=numbers.length-1;i+=2){
//     console.log(numbers[i])
// }

Question:2 
// Given the array:
// const cities = ["Ahmedabad", "Surat", "Rajkot", "Vadodara", "Bhavnagar"];
// Print all city names in reverse order (last to first) using a loop.

Answer:2 
// for (var i = cities.length-1; i>=0;i--){
//     console.log(cities[i])
// }


Question:3 
// Given the array:
// const scores = [12, 90, 7, 89, 23];
// Find and print the second largest number.
Answer:3 
// var p = 0
// var greatesSecond = 0;


Question:4 
// Given the array:
// const colors = ["Red", "Blue", "Green", "Yellow"];
// Use push() to add "Purple" at the end and unshift() to add "Black" at the beginning. Then print the final array.

Answer:4 
// colors.push("Purple")
// colors.unshift("Black")
// console.log(colors)

// [ 'Black', 'Red', 'Blue', 'Green', 'Yellow', 'Purple' ]

Question:5 
// Given the matrix:

// const matrix = [
//     [10, 20, 30],
//     [40, 50, 60]
// ];
// Calculate and print the sum of all elements.
Answer:5 
// var p = 0
// for (var i = 0; i<=matrix.length-1;i++){
//     for(var j = 0; j<=matrix[0].length-1;j++){
//         p =p+ matrix[i][j]
//     }

// }
// console.log(p)


Question:6 
// Given the array:
// const marks = [45, 67, 89, 32, 76, 91, 54];
// Count how many numbers are greater than 50 and print the count.
Answer:6 
// let greatest = 50;
// var p = 0
// for (let i = 0; i<=marks.length-1; i++){
//     if (greatest<marks[i]){
        
//         var p = p + 1

//     }

// }
// console.log(p)


Question:7 
// Given the matrix:

// const matrix = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ];
// // Print only the main diagonal elements (1, 5, 9).

// for(var i = 0; i<matrix.length;i++){
//     for (var j = 0; j<matrix[i].length;j++){
//         if(i==j){
//             console.log(matrix[i][j])

//         }

//     }

// }


// # 15. Multiple Choice Questions
Question:1 
// What will be the output of the following code?

// const arr = [5, 10, 15, 20];
// console.log(arr[arr.length - 1]);

Answer:1 
// 20 

Question:2 
// Which of the following correctly adds an element at the beginning of an array?
// const arr = [10, 20, 30];
Answer:2 
// arr.unshift(5)

Question:3 
// What does the following code print?

// const fruits = ["Apple", "Banana", "Mango"];
// console.log(fruits.indexOf("Orange"));
Answer:3 
// -1


Question:4 
//  Which statement about JavaScript arrays is true?
// a) Arrays can only store numbers
// b) Arrays are always sorted
// c) Arrays can store mixed data types
// d) Array indexes start from 1

Answer:4 
// (c)

Question:5 
// What is the output of this code?

// let nums = [1, 2, 3];
// nums.pop();
// nums.push(4);
// console.log(nums);

Answer:5 
// [2,3,4]

Question:6 
//  In the following 2D array, what does matrix[2][1] return?

// const matrix = [
//     [10, 20],
//     [30, 40],
//     [50, 60]
// ];
Answer:6 
// 60

Question:7 
//  What will be printed?

// const data = [10, "Hello", false];
// console.log(typeof data[1]);
// a) number
// b) string
// c) boolean
// d) object
Answer:7 
// (b)


// #16-A Mini Assignment 1: Shopping Cart Calculator
// Given Input:

// const cart = [
//     ["Laptop", 45000, 1],
//     ["Mouse", 800, 2],
//     ["Keyboard", 1500, 1],
//     ["Headphones", 2500, 1]
// ];
// var grandTotal=0
// for(var i = 0;i<cart.length-1;i++){
//     let item = cart[i][0];
//     let price = cart[i][1];
//     let quietity = cart[i][2];
//     let totalPrice = price*quietity
//     grandTotal += price
//     console.log("Product : ",item)
//     console.log("Price : ",price)
//     console.log("Quantity : ",quietity)
//     console.log("Item Total : ", totalPrice)
//     console.log(".............................................")

// }

// console.log("Grand Total:",grandTotal)
// if (grandTotal>50000){
//     var finalTotal = grandTotal- (grandTotal*10)/100
//     console.log("Final payable : ",finalTotal)
// }else{
//     console.log("No discount : ",grandTotal)
// }



// #16-B Mini Assignment 2: Classroom Attendance Tracker

// Given Input:

// const attendante = [
//         ["Jenil", ["P", "P", "A", "P", "P"]],
//         ["Mahir", ["P", "A", "P", "P", "A"]],
//         ["Yashvi", ["P", "P", "P", "P", "P"]],
//         ["Arjun", ["A", "A", "P", "P", "A"]]
// ]
// let highest = 0;

// for(var i = 0; i<=attendante.length-1;i++){

//     var sum = 0;
//     let studentName = attendante[i][0];
//     for (var j =0; j<=attendante[i][1].length-1;j++){
//         if (attendante[i][1][j]=="P"){
//             sum +=1
//         }
        
//     }
//     let persent = sum
//     let absent = 5-sum
//     let presentageofAttendence = (sum/5)*100
//     if (highest < sum){
//         highest=sum
//         var name = studentName
        
//     }

//     console.log("Student name:",studentName)
//     console.log("Persent:",persent)
//     console.log("Absent:",absent)
//     console.log("Persentage of Attendence:",presentageofAttendence)
//     if (presentageofAttendence>75){
//         console.log("status:Good")
//     }else{
//         console.log("status:Low Attendence")
//     }
    
//     console.log("......................................................")

// }
// console.log("Highest attendence:",highest,name)



// #16-C Mini Assignment 3: Movie Rating Analyzer
// Given Input:
// const movies = [
//     ["Inception", [9, 8, 9, 10, 8]],
//     ["Avatar", [7, 8, 7, 6, 8]],
//     ["Interstellar", [10, 9, 9, 10, 9]],
//     ["Joker", [8, 7, 8, 9, 8]]
// ];
// Tasks:

// For each movie, calculate the average rating.
// Print in this format:
// Movie: Inception
// Ratings: 9 8 9 10 8
// Average Rating: 8.8
// Verdict: Excellent
// Verdict rules:
// Average ≥ 9 → Excellent
// Average ≥ 7 and < 9 → Good
// Average < 7 → Average
// Bonus: Find and print the movie with the highest average rating.

// for(var i = 0; i<movies.length-1;i++){
//     let movieName = movies[i][0];
//     var bag = ""
//     var sum = 0
//     for (var j = 0; j<=movies[i][1].length-1;j++){
//         bag += movies[i][1][j]+" "
//         sum += movies[i][1][j]
//     }
//     let avg = sum/movies[i][1].length
//     console.log("Movie : ",movieName)
//     console.log("Rating : ", bag)
//     console.log("Average Rating : ", sum/movies[i][1].length)
//     if (avg>=9){
//         console.log("Verdict : Excellent")
        
//     } else if (9>avg>=7){
//         console.log("Verdict : Good")
        
//     }else{
//         console.log("Verdict : Average")
//     }

//     console.log("........................................")
    
// }


// #16-D Mini Assignment 4: Temperature of the Week
// Given Input:

const temperatures = [
    ["Monday", 32],
    ["Tuesday", 35],
    ["Wednesday", 30],
    ["Thursday", 28],
    ["Friday", 33],
    ["Saturday", 36],
    ["Sunday", 31]
];
// Tasks:

// Print the temperature of each day.
// Find and print:
// Highest temperature + day
// Lowest temperature + day
// Average temperature of the week
// Print a warning if any day has temperature ≥ 35:
// Heat Alert on <Day>
var highest = 0;
var lowest = 1000;
for(var i = 0; i<=temperatures.length-1;i++){
    let day = temperatures[i][0];
    let temperature = temperatures[i][1];
    if(highest< temperatures[i][1]){
        highest= temperatures[i][1]
    }
    if(lowest>temperatures[i][1]){
        lowest = temperatures[i][1]
    }
    console.log("Day : ", day);
    console.log("Temperature : ",temperature);
    console.log(".............................................")
    if (temperature>35){
        console.log("Heat Alert on <Day>")
    }


}
console.log("Highest temperature : ", highest)
console.log("Lowest temperature : ",lowest)





































































