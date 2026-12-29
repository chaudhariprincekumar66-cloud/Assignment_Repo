let number = 5
localStorage.setItem("sibling",number)
console.log(number(localStorage.getItem("sibling")))
let div = document.createElement("div")
div.innerHTML = `<p>sibling : ${number} ==> Type of number : ${typeof(number)}</p>`


