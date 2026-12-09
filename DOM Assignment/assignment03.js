let a = document.getElementById("box")
let b = document.getElementById("text")
let c= document.getElementById("btn")

c.addEventListener("click",change)
Is = true
function change(){
    if(Is){
        a.style.backgroundColor = "orange"
        b.style.color = "yellow"
        Is = false
    }else{
        a.style.backgroundColor = "yellow"
        b.style.color = "red"
        Is = true

    }

}






