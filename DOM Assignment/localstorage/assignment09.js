
let form  = document.getElementById("form")
let input = document.getElementById("int")
let submit = document.getElementById("sub")
let listun = document.getElementsByClassName("un")


form.addEventListener("submit",function(e){
    e.preventDefault()
    let li = document.createElement("li")
    li.innerHTML = `<p>${input.value}</p>
    `
    let btn = document.createElement("button")
    btn.innerHTML = "Remove"
    listun.append(li)
    listun.append(btn)
    btn.addEventListener("click",function(){
        li.remove()
        btn.remove()

    })
    
})

console.log(listun)

localStorage.setItem(JSON.stringify("list"),listun)

for(let i = 0;i<JSON.parse(localStorage.getItem("list")).length;i++){
    
    
}



