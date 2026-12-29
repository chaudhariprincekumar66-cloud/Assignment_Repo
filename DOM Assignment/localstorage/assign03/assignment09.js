let head = document.getElementById("head")
let btn = document.getElementById("btn")
let count = 0


btn.addEventListener("click" , function(){
    
    count+=10
    localStorage.setItem("counts",count)
    head.innerHTML = localStorage.getItem("counts")

})
count = Number(localStorage.getItem("counts"))
head.innerHTML = localStorage.getItem("counts")