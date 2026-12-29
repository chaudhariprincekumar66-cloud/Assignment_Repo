let button = document.getElementById("btn")

document.body.style.backgroundColor = localStorage.getItem("colors")
button.addEventListener("click",function(){
    if(document.body.style.backgroundColor == "white"){
        document.body.style.backgroundColor = "black"
        localStorage.setItem("colors","black")
    }else{
        document.body.style.backgroundColor = "white"
        localStorage.setItem("colors","white")
    }
})








