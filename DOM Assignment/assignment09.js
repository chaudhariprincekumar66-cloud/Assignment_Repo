let a = document.getElementById("btn")

a.addEventListener("click",mode)

document.body.style.backgroundColor = "white"

console.log("prince")
function mode(){
    if(document.body.style.backgroundColor == "white"){
        a.innerHTML = "Night Mode On"
        console.log("prince")
        document.body.style.backgroundColor = "black"
    }else{
        document.body.style.backgroundColor = "white"
        a.innerHTML = "Day Mode On"
    }
}






















