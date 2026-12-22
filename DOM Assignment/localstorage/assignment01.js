function saveUsername(name){
    let userName = name
    localStorage.setItem("name",userName)
}
saveUsername()

function getUsername(){
    return localStorage.getItem("name")
    

}

console.log(getUsername())








