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





































