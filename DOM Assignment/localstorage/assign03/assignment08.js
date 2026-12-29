let a = document.getElementById("btn")
let b = document.getElementById("text")
let q = true

a.addEventListener("click",function(){
    if(q){
        b.innerHTML = "Notification On"
        localStorage.setItem("bool",b.innerHTML)
        q = false
    }else{
        b.innerHTML = "Notification Off"
        localStorage.setItem("bool",b.innerHTML)
        q = true
    }
    
})
let p = localStorage.getItem("bool")
b.innerHTML = p



