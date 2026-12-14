let a = document.getElementById("quotes")
let b = document.getElementById("author")
let c = document.getElementById("changer")

let quotes = [
    {quote:"Believe in yourself", author: "maulik"},
    {quote:"Feel pain except pain and know pain those who do not know pain will never understand true peace", author: "sciencetist shrey"},
    {quote: "childrens who never saw war and peace have different value", author : "sciencetist shrey"},
    {quote: "never give up", author : "maulik patel"},
    {quote: "where everyone stop think we start from there", author : "Prince"},
]

c.addEventListener("click",changer)
function changer(){
    
    let ind = Math.floor(Math.random()*quotes.length)
    a.innerHTML = quotes[ind].quote
    b.innerHTML = quotes[ind].author
}









