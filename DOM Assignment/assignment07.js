let a = document.getElementById("count")
let b = document.getElementById("increase")
let c = document.getElementById("decrease")
let d = document.getElementById("reset")

b.addEventListener("click",increase)
let count = 0
function increase(){
    count++
    a.innerHTML = count
    if (count>=0){
        a.style.color = "green"
    }else{
        a.style.color = "red"

    }
    
}

c.addEventListener("click", decrease)
function decrease(){
    count--
    a.innerHTML = count
    if (count>=0){
        a.style.color = "green"
    }else{
        a.style.color = "red"

    }

    
}

d.addEventListener("click", reset)

function reset(){
    count =0
    a.innerHTML = 0

    
    
}










