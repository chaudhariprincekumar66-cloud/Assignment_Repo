let a = document.getElementsByClassName("btn1")
let b = document.getElementById("result")
let c = document.getElementById("x")
let d = document.getElementById("o")
let e = document.getElementById("reset")
let isX = ""
    e.addEventListener("click",reset)
    function reset(){
        
       for(let i =0; i<a.length; i++){
        a[i].innerHTML = ""
        b.innerHTML = ""
        a[i].style.backgroundColor = "brown";
        isX = ""
        count = true
        
       }}

c.addEventListener("click",startX)
function startX(){
    isX = false
}
d.addEventListener("click",startO)
function startO(){
    isX = true

}





let count = true;
// let isX = true;
for(let i = 0; i<a.length; i++){
    
        a[i].addEventListener("click",clickfunc)
        a[i].style.backgroundColor = "brown"

        function clickfunc(){
                if(a[i].innerHTML != "" || !count ){


                    return
                }
                // else if (!count){
                //     // b.innerHTML = `${text[0]} winner`
                //     return
                    
                // }
                
                if(isX==true){
                    a[i].innerHTML = "O";
                    a[i].style.backgroundColor = "yellow"
                    
                    
                    isX = false;
                }
                else{
                    a[i].innerHTML = "X";
                    a[i].style.backgroundColor = "red"
                    isX = true;

                }
                win()
        }
    }

const victory = [
    [0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]
]


function win(){
    for(let i = 0; i < victory.length;i++){
        let text = []
        for (let j = 0; j < 3; j++){
            let ind = victory[i][j]
            text[j]=a[ind].innerHTML
        }
        console.log(text)
        if (text[0]== text[1] && text[1]==text[2] && text[0]!=""){
            b.innerHTML = `${text[0]} winner`
            count = false;
   
        }

    }
}



























