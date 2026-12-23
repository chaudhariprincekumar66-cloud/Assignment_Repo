let a = document.getElementById("int")
let b = document.getElementById("btn")

let arr = []
b.addEventListener("click", function(){
    localStorage.setItem("array",JSON.stringify(arr))
    arr.push(a.value)
    localStorage.setItem("newArray",JSON.stringify(arr))
     let q = document.getElementById("main")
    let p = JSON.parse(localStorage.getItem("newArray"))
    // console.log(p)
    let li = document.createElement("li")
    li.innerHTML = `<h3>[${p}]</h3>`
    
    
    q.append(li)

})
console.log(arr)

localStorage.setItem("display",q)
let store = localStorage.getItem("display")

// function displayTodo(){
//     for(let i = 0; i)
// }






