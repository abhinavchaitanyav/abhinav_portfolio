const searchBar = document.getElementById("searchBar")

searchBar.addEventListener("keyup", function(){

let value = searchBar.value.toLowerCase()

let animals = document.querySelectorAll(".animal-card")

animals.forEach(function(animal){

let name = animal.getAttribute("data-name")

if(name.includes(value)){

animal.style.display="block"

}
else{

animal.style.display="none"

}

})

})


function filterAnimals(type){

let animals = document.querySelectorAll(".animal-card")

animals.forEach(function(animal){

if(type==="all"){

animal.style.display="block"

}

else if(animal.getAttribute("data-type")===type){

animal.style.display="block"

}

else{

animal.style.display="none"

}

})

}