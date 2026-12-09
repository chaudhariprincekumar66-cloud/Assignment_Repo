let a = document.getElementById("digit")
let c = document.getElementById("text")



a.addEventListener("keydown", digitCount)


let count = 0
function digitCount(e){
   
    
    if(count>50 && e.key != "Backspace"){
        count +=1
        c.innerHTML = count
        c.style.color = "red"

    }else if(count<=50 && e.key != "Backspace"){
        count+=1
        c.innerHTML = count
        c.style.color = "black"
    }else{

        if (count==0){
            count = 0
            
            c.innerHTML = count
            
        }else if(count<=50){
            count-=1
            c.style.color = "black"
            c.innerHTML = count
        }else{
            count-=1
            c.innerHTML = count

        }
        
    }


}

// function keydown(e){
//     if (e.key == "Backspace"){
//         count-=1
//         c.innerHTML = count
//     }

// }



// let b = document.getElementById("int")
// // let c = document.getElementById("body")

// b.addEventListener("keypress",keyfun)
// function keyfun(l){
//     if(l.key == "Shift"){
//         document.body.style.backgroundColor = "blue"
//     }
//     else if (l.key == "Enter"){
//         document.body.style.backgroundColor = "yellow"
//     }

// }


    
