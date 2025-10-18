let apiKey = "aa1766aaffd98ad6f001af4485501f1e";
const formEl = document.querySelector("form");
const searchInput = document.getElementById("city-input");


formEl.addEventListener("submit", function(event){
    event.preventDefault();
    let searchText = searchInput.value;
    getCity(searchText)
})

async function getCity(searchText){
    try {
        const response = await fetch(`http://api.openweathermap.org/data/2.5/weather?q=${searchText}&appid=${apiKey}&units=metric`)
        if(!response.ok){
            throw new Error("something went wrong")
        }
        const data = await response.json();
        console.log(data);
        
        
    } catch (error) {
        
    }
}
