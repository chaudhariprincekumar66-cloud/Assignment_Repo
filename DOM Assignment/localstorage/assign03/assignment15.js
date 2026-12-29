let btn = document.getElementById("btn")
let int = document.getElementById("input")
let list = document.getElementById("un")

let movies = JSON.parse(localStorage.getItem("movies")) || []





function dispMovie(MovieArr){
    list.innerHTML = ""

    for(let i = 0;i< MovieArr.length;i++){
        let li = document.createElement("li")
        let button = document.createElement("button")
        button.innerHTML = "delete"
        li.innerHTML = MovieArr[i]
        list.append(li)
        li.append(button)
        button.addEventListener("click",function(){
            li.remove()

            deleteList(i)


        })
}

}
dispMovie(movies)


function deleteList(ind){
    let filterMovies = movies.filter((elem,i)=>i !== ind)
    movies = filterMovies
    
    localStorage.setItem("movies",JSON.stringify(movies))
}

btn.addEventListener("click",function(){
    movies.push(int.value)
    localStorage.setItem("movies",JSON.stringify(movies))
    dispMovie(movies)
})



