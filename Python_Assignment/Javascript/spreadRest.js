// Assignment - Spread(...) & Rest(...) operator in JS(ES6)

Question:1 
// Create a new array that is an exact copy of [10, 20, 30] using the spread operator. Then add the number 40 at the end of the new array without changing the o
Answer:1
// let arr = [10,20,30]
// let newArr = [...arr,40]
// console.log(newArr)

Question:2 
// You have two arrays:
// let frontend = ["HTML", "CSS"]
// let backend = ["Node", "MongoDB"]
// Merge them into a single array called fullStack using spread.

Answer:2 
// let fullStack = [...frontend,...backend]
// console.log(fullStack)

Question:3 
// Given the array let scores = [45, 67, 89, 32, 90], create a new array that contains 0 at the beginning, all the scores in the middle, and 100 at the end. Also convert the string "JavaScript" into an array of individual characters using spread.
Answer:3 
// let scores = [45,67,89,32,90]
// let updatedArr = [0,...scores,100]
// console.log(updatedArr)
// let language = "JavaScript"
// let arrLanguage = [...language]
// console.log(arrLanguage)


// Spread with Objects
Question:1
// Make a shallow copy of this object using spread:
// let student = { name: "Arjun", age: 19 }

Answer:1 
// let copystudent = {...student}
// console.log(copystudent)
// console.log(student)


Question:2 
// Merge these two objects into one:
// let personal = { name: "Krishna", city: "Ahmedabad" }
// let academic = { branch: "CSE", year: 2 }
// Answer:2 
// let studentData = {...personal,...academic}
// console.log(studentData)


Question:3 
// Start with this object:
// let user = { name: "Jenil", age: 20, city: "Surat" }
// Create a new object that keeps all existing properties, changes the age to 21, and adds a new property college: "CodingGita". Make sure the original object remains unchanged.

Answer:3 
// let updated = {...user,age : 21}
// console.log(updated)


// Spread in Function Calls

Question:1
// Write a function multiply(a, b, c) that returns the product of three numbers. Then call it by spreading the array [2, 4, 5].

Answer:1

// function multiply(a,b,c){
//     return a*b*c
// }
// console.log(multiply(...[2,4,5]))


Question:2 
// Use the spread operator with Math.max() to find the highest number from the array [78, 92, 65, 88, 95].
Answer:2
// arr =  [78, 92, 65, 88, 95]
// findMax = Math.max(...arr)
// console.log(findMax)


Question:3
// Create a function introduce(name, age, city) that prints a sentence using the three parameters. Call this function by spreading an array that contains a name, age, and city. Also demonstrate what happens if the array has more or fewer than 3 elements
Answer:3
// function introduce(name,age,city){
//     return `My name is ${name} from ${city}. I am ${age} year old `
// }
// console.log(introduce(...["prince kumar",18,"Rajasthan"])) //My name is prince kumar from Rajasthan. I am 18 year old 
// console.log(introduce(...["prince kumar","Jaipur",18,"Rajasthan",45678,"fg458"]))//My name is prince kumar from 18. I am Jaipur year old 
// console.log(introduce(...["prince kumar",18]))//My name is prince kumar from undefined. I am 18 year old 



// Rest in Function Parameters
Question:1
// Write a function sumAll(...numbers) that accepts any number of arguments and returns their total sum.
Answer:1

// function sumAll(...numbers){
//     sum = 0
//     for(let i = 0;i<numbers.length;i++){
//         sum = sum + numbers[i]
//     }
//     console.log(sum)

// }
// sumAll(1,2,3,4,5,6)

Question:2
// Create a function showDetails(firstName, ...otherInfo) that prints the first name separately and the remaining values as an array.
Answer:2

// function showDetails(firstName,...otherInfo){
//     console.log(firstName)
//     console.log(otherInfo)

// }
// showDetails("Prince kumar",1,2,3,4,56)


Question:3
// Write a function calculateAverage(...marks) that takes any number of marks, calculates their average, and returns it. If no marks are passed, return 0. Also handle the case where only one mark is given.
Answer:3

// function calculateAverage(...marks){
//     if (marks.length ==0){
//         return `The average marks : ${0}`
//     }else{
//         sum = 0
//         for(let i = 0; i<marks.length;i++){
//             sum = sum + marks[i]

//         }
//         return `The average marks : ${sum/marks.length}`
//     }
// }    

// console.log(calculateAverage(13,51,45,96))


// Rest in Array Destructuring
Question:1
// From the array ["HTML", "CSS", "JavaScript", "React"], extract the first element into a variable called first and put the remaining elements into an array called rest.
ANswer:1
// let language = ["HTML", "CSS", "JavaScript", "React"];
// let  [first, ...rest] = language
// console.log(rest)
// console.log(first)

Question:2
// Given let colors = ["Red", "Green", "Blue", "Yellow", "Purple"], extract the first two colors into separate variables and collect the rest into a new array
Answer:2 
// let colors = ["Red", "Green", "Blue", "Yellow", "Purple"]

// let [first,second,...rest] = colors
// console.log(first)
// console.log(second)
// console.log(rest)


Question:3 
// You have an array of student names: ["Arjun", "Mahir", "Krishna", "Jenil", "Aryan", "Dev"]. Extract the first name as monitor, the second name as viceMonitor, and put all remaining names into an array called students. Then write a small function that accepts any number of extra names using rest and adds them to the students array.
Answer:3

//??????????????????????????????????????????????????????????????????????????????????????????????????????


// let studentName = ["Arjun", "Mahir", "Krishna", "Jenil", "Aryan", "Dev"]
// let [monitor,viceMonitor,...students] = studentName

// function add(...name){
//     let updated = [...students,...name]
//     console.log(updated)
//     return `After new students add in list of old students ${updated}.`
// }


// console.log(add("Prince kumar","Piyush kumar"))



// Rest in Object Destructuring
Question:1
// From this object:
// let student = { name: "Arjun", age: 19, branch: "CSE" }
// Extract the name into a variable and put the remaining properties into a new object called details.

Answer:1
// let student = { name: "Arjun", age: 19, branch: "CSE" }
// let {name:newName, ...details} = student
// console.log(newName)
// console.log(details)


Question:2
// Given:
// let product = { id: 101, title: "Laptop", price: 45000, brand: "Dell", rating: 4.5 }
// Extract title and price into separate variables and collect the rest of the properties into an object called info.

Answer:2 
// let product = { id: 101, title: "Laptop", price: 45000, brand: "Dell", rating: 4.5 }

// let {title,price,...info} = product
// console.log(price)
// console.log(title)
// console.log(info)


Question:3
// Start with this object:
// let user = { name: "Krishna", age: 20, city: "Ahmedabad", skills: ["HTML", "CSS", "JS"], college: "CodingGita" }
// Extract name and skills. Put everything else into a new object called profile. Then create a function that accepts any number of additional skills using rest and returns a new skills array that combines the original skills with the new ones.

Answer:3 

// let user = { name: "Krishna", age: 20, city: "Ahmedabad", skills: ["HTML", "CSS", "JS"], college: "CodingGita" }

// let {name,skill,...profile}= user

// function add(...slill){
//     console.log([...user.skills,...slill])
// }

// add("python","DSA")


