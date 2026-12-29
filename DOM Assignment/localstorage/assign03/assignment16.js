let un = document.getElementById("un")
let container = document.getElementById("con")
let lists = ["HTML-CSS","Java-Script","Python","Node-js","React-js"]
localStorage.setItem("upList",JSON.stringify(lists))
let updatedList = JSON.parse(localStorage.getItem("upList"))
let button = document.getElementById("add")
let input = document.getElementById("int")


for(let i = 0; i<updatedList.length;i++){
    let li = document.createElement("li")
    li.innerHTML = `<div class="check"><p>${lists[i]}</p>
                    <input type="checkbox">
                    </div>`
    un.append(li)

}

button.addEventListener("click",skills)
    
function skills(){
    // updatedList = []
    
    
    updatedList.push(input.value)
    localStorage.setItem("upList",JSON.stringify(updatedList))
    for(let i = 0; i<lists.length;i++){
    let li = document.createElement("li")
    li.innerHTML = `<div class="check"><p>${lists[i]}</p>
                    <input type="checkbox">
                    </div>`
    un.append(li)
}
}



