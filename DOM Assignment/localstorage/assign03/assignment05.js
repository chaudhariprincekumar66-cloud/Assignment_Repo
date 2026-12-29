let name = "Prince"
let hobby = "play"
let country = "India"
let P1 = document.getElementById("p1")
let P2 = document.getElementById("p2")
let P3 = document.getElementById("p3")

localStorage.setItem("Name",name)
localStorage.setItem("Hobby",hobby)
localStorage.setItem("Country",country)

P1.append(localStorage.getItem("Name"))
P2.append(localStorage.getItem("Hobby"))
P3.append(localStorage.getItem("Country"))






