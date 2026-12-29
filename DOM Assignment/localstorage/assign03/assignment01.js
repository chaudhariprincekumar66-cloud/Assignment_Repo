function saveCity(city){
    localStorage.setItem("city",city)

}
saveCity("prince")

function getCity(){
    if (localStorage.getItem("city") == "undefined"){
        console.log("not found")
    }else{
        console.log(localStorage.getItem("city"))
    }

}


getCity()







