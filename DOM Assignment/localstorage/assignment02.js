let number = 25;
let boolean = true;
localStorage.setItem("num",number)
localStorage.setItem("bool",boolean)


console.log(typeof(localStorage.getItem("num")))
console.log(typeof(localStorage.getItem("bool")))


// let reNum = localStorage.getItem("num")
// let reBool = localStorage.getItem("bool")

// console.log(reBool)
// console.log(reNum)




// 1. Your original data (objects, arrays, numbers, booleans)
const userData = {
  name: "Alex",
  age: 25,
  isAdmin: true,
  scores: [95, 88, 92]
};

// 2. SAVE: Convert to a JSON string before storing
localStorage.setItem("user", JSON.stringify(userData));

// 3. RETRIEVE: Parse it back into its original data types
const retrievedData = JSON.parse(localStorage.getItem("user"));

console.log(retrievedData.age);          // 25 (number)
console.log(typeof retrievedData.age);   // "number"
console.log(retrievedData.isAdmin);      // true (boolean)
console.log(Array.isArray(retrievedData.scores)); // true
