let a = document.getElementById("form")
let b = document.getElementById("submit")
let c = document.getElementById("message")
let d = document.getElementById("name")
let p = document.getElementById("age")
let f = document.getElementById("laptop")


b.addEventListener("click",formsub)

function formsub(e){
    e.preventDefault()
    
    d.value = "";
    p.value = "";
    f.value = "";
    c.innerHTML = "thank for sumbmit form"
        
}

// a.addEventListener("click",resend)
// function resend(){
//     c.innerHTML = ""

// }















