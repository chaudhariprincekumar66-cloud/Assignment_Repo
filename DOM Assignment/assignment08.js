let box = document.getElementById("con")
document.addEventListener("keydown",keyfunc)



function keyfunc(){
    let a = (Math.random()*256)
    let b = (Math.random()*256)
    let c = (Math.random()*256)
    box.style.backgroundColor = `rgb(${a},${b},${c})`


}







































