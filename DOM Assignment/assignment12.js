let form = document.getElementById("form")
let input = document.getElementById("todo")
let cont = document.getElementById("un")

form.addEventListener("submit",function(e){
    e.preventDefault()
    let li = document.createElement("li")
    li.innerHTML = `<p>${input.value}</p>
    <button class = "remove">remove</button>`

    let rub = document.getElementsByClassName("remove")
    let lis = document.getElementsByTagName("li")


console.log(rub)
    cont.append(li)
    for(let i = 0; i<rub.length;i++){
    rub[i].addEventListener("click",function(){
        console.log(rub)
        lis[i].remove()
        
    
    })
}

})
// let rub = document.getElementsByClassName("remove")
// if(rub.length>0){

// console.log(rub)

// }




































