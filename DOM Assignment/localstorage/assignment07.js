let inp = document.getElementById("inp")
let btn = document.getElementById("btn")
let list = document.getElementById("list")

let arr = JSON.parse(localStorage.getItem("todo")) || []
displatTodo()
  

btn.addEventListener("click", function(){ 
    let currtodo = inp.value
    arr.push(currtodo)
    localStorage.setItem("todo", JSON.stringify(arr))
    displatTodo()
})


function displatTodo(){
    list.innerHTML = ""
    for(let i =0; i<arr.length; i++){
        let li = document.createElement("li")
        li.innerHTML = `<p>${arr[i]}</p>`
        list.append(li)
    }
}