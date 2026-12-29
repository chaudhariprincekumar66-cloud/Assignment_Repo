let btn1 = document.getElementById("btn1")
let btn2 = document.getElementById("btn2")

let Name = "Prince"
let Age = 18
let country = "India"



btn1.addEventListener("click", function(){
    localStorage.setItem("name",Name)
    localStorage.setItem("age",Age)
    localStorage.setItem("country",country)

})

btn2.addEventListener("click", function(){
    localStorage.removeItem("age")
})


































