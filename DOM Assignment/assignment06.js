let a = document.getElementsByClassName("colorchanger")
a[0].style.backgroundColor = "white"
document.addEventListener("keydown",colorchange)

function colorchange(e){
    console.log("prince") 
    if (e.key == " "){
        if (a[0].style.backgroundColor === "white"){
            console.log("p")
            a[0].style.backgroundColor = "red"
        }else if (a[0].style.backgroundColor === "red"){
            console.log("q")
            a[0].style.backgroundColor = "yellow"
        }else if(a[0].style.backgroundColor == "yellow"){
            console.log("r")
            a[0].style.backgroundColor = "orange"
        }else if(a[0].style.backgroundColor ===  "orange"){
            console.log("y")
            a[0].style.backgroundColor = "blue"
        }else{
            a[0].style.backgroundColor = "white"

        }
         
    }
}












