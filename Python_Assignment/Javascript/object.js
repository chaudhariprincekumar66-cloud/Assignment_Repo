// Assignment – Objects in JavaScript
// Section 1: What Is an Object?
Question:1 
// Create an object named book with three properties: title, author, and pages.

Answer:1 

// const book = {title: "play with graph",
//     author: "amit m. agrawal",
//     pages : 156
// }


Question:2 
// Create an object that stores a string, a number, and a boolean value.
Answer:2 

// const mixes = {
//     name : "Prince",
//     isPresent : true,
//     arr : [1,2,3,4,5],
//     obj : {
//         primaryEducation : "SRVM",
//         address : "Rajasthan",
//     }

// }

Question:4 
// Create an object that includes all six types of values: string, number, boolean, array, nested object, and a method.
Answer:4 
// const product ={
//     name : "Laptop",
//     quietity : 5,
//     price : 100000,
//     isPresent : false,
//     arr : [45,788,96,457,12],
//     object : {
//         showroom : "palanpur",
//         place : "palanpur"
//     },
//     method : function(){
//         totalPrice : this.price*this.quietity

//     }
// }

Question:5 
// Write an object named student that has a method returning a greeting message using the student’s name.
Answer:5 
// const student = {
//     method : function(){
//         return "where contradiction happen mathamatics come there"
//     },


// }
// console.log(student.method())


// Section 2: Why Do We Need Objects?

Question:1 
// Explain in one or two lines why using an object is better than using many separate variables.
Answer:1
// because we access elements from object , object is work as collection of data. we put every type of data in object for example "string", "number","array",

Question:2 
// Create objects for a student and a book. Show how related data is grouped together.
Answer:2 
// const student = {
//     name : "Prince",
//     isPresent : true,
//     arr : [1,2,3,4,5],
//     obj : {
//         primaryEducation : "SRVM",
//         address : "Rajasthan",
//     }

// }


// const books = {
//     name : "Play with graph",
//     author : "HC verma"
// }


Question:3 
// Given five separate variables about a car, convert them into a single well-structured object.
ANswer:3 

// const car = {
//     name : "punch",
//     model : "15DT36W",
//     company : "TATA",
//     year : 2026
// }


// Section 3: Creating Objects
Question:1 
// Create a student object using object literal syntax.
Answer:1 
// const student = new Object();
// student.name = "Prince";
// student.age = 18;
// student.college = "Codingita"

// console.log(student)

Question:2 
// Create an empty object using new Object() and add three properties to it.
Answer:2 
// const empty = new Object();
// empty.registrationNumber = 235689471556;
// empty.examName = "Jee Advance";

// console.log(empty)


Question:3 
// Create a constructor function named Car that accepts brand and model, then create two car objects using it.
Answer:3 
// function car(name, model,company){
//     this["Name"] = name;
//     this["ModelName"] = model;
//     this["CompanyName"] = company

// }
// let carInfo = new car("Venue","25DT69W","TATA")
// console.log(carInfo)


Question:4 
// Create the same employee data once using object literal and once using a constructor function.
Answer:4 

// const employeeData = new Object();
// employeeData.name = "fen";
// employeeData.Id = 2569265;
// employeeData.salary = 50000;

// console.log(employeeData)


Question:5
// Create three student objects using a constructor function and store them in an array.
Answer:5 
// function students(st1,age1,st2,age2,st3,age3){
//     this.studentFirst = [st1,age1];
//     this.studentSecond = [st2,age2];
//     this.studentThird = [st3,age3];
// }

// let information = new students("Sandeep",8,"piyush",13,"Anurag",12)

// console.log(information)


// Section 4: Accessing Object Properties

Question:1
// Access and print the name and age of a student object using dot notation.
Answer:1
// const student = {
//     name : "Prince",
//     age : 18 ,

// }
// console.log(student.name)
// console.log(student.age)


Question:2 
// Access a property that has a space in its key using bracket notation.
Answer:2 
// const student = {
//     "Full name" : "Prince",
//     "Birth of Date" : 18 
// }
// console.log(student["Full name"])
// console.log(student["Birth of Date"])


Question:3 
// Store a property name in a variable and access its value using that variable.
Answer:3 

// const obj = {}
// obj.name = "Prince";
// obj.age = 18

// console.log(obj)

Question:4 
// Create an object with five properties and print all values using both dot and bracket notation.
Answer:4 
// const fiveproperties = {

// }
// fiveproperties["Garden name"] = "Chidiya gar";
// fiveproperties["Flower name"] = "Rose";
// fiveproperties["Hobby name"] = "Gardening"

// console.log(fiveproperties)


Question:5 
// Write code that correctly accesses a property when the key is stored in a variable (show both correct and incorrect ways).
ANswer:5 

// const fiveproperties = {
//     "Garden name" : "Chidiya gar",
//     "Flower name" : "Rose",
//     "Hobby name" : "Gardening"
// }
// // correct method

// console.log(fiveproperties["Garden name"]) // Chidiya gar

// // incorrect method 

// console.log(fiveproperties["landload name"]) //undefined



// Section 5: Adding New Properties
Question:1 
// Create an object with two properties and then add a third property to it.
Answer:1 
// const updating = {
//     "updated name" : "Prince chaudhary",
//     "updated Roll number" : 253645,

// }
// updating["updated enrollnumber"] = 123456789
// updating["updated Email address"] = "prince@gmail.com"
// updating.carNumber = "RJ1230"
// console.log(updating)


// Section 6: Updating Property Values
// const student = {
//     name : "Prince chaudhary",
//     age : 18,
//     "Registration number": 123456789,
//     "Roll number" : 1589,
    
// }
// student.age = 20
// student["Roll number"] = 3256
// student["Registration number"] = 987456123

// console.log(student)


// Section 7: Deleting Properties
const student = {
    name : "Prince chaudhary",
    age : 18,
    "Registration number": 123456789,
    "Roll number" : 1589,
    
}
delete student.name

console.log(student.name) // undefined
console.log(student) // { age: 18, 'Registration number': 123456789, 'Roll number': 1589 }
console.log(student.Age)
console.log(student.name) // undefined


// Section 8: Objects Can Store Anything
// const mixes = {
//     "student name" : ["prince","anurag","piyush","sandeep","hemant"],
//     marks : [20,50,80,90,86],
//     rollNo : [1,2,3,4,5],
//     hello : {
//         "coaching address" : "Beawar",
//         "help line number" : 5689472358

//     }

// }


// Section 9: Methods & the this Keyword

// const method = {

// }








































































































































