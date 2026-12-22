function saveTodos(language,status){
    

}
saveTodos("DSA")

function getTodos(status){
    let p = JSON.parse(localStorage.getItem("arr"))
    p.push(status)
    localStorage.setItem("newArr",JSON.stringify(p))

    console.log(p)

}

getTodos("Revision")









