const apiKey = "aa1766aaffd98ad6f001af4485501f1e";
const  cityInput = document.getElementById("city-input");
const getWeatherInfo =document.querySelector("form");
const weatherDataEl =document.querySelector(".weather-data");

getWeatherInfo.addEventListener("submit", (event)=>{
    event.preventDefault();
    const cityValue = cityInput.value;
    getWeather(cityValue);
    
})
async function getWeather(cityValue){
    try {
            const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityValue}&appid=${apiKey}&units=metric`)
            if(!response.ok){
                throw new Error("Something went wrong");
            }
            const data = await response.json();          
            console.log(data);
              
            const temperature = Math.round(data.main.temp);
            const description = data.weather[0].description;
            const icon = data.weather[0].icon;
            const details = [
                `Feel like: ${Math.round(data.main.feels_like)}`,
                `Humidity: ${Math.round(data.main.humidity)}`,
                `wind Speed: ${Math.round(data.wind.speed)}`
            ];
            weatherDataEl.querySelector(".icon").innerHTML = `
            <img src="http://openweathermap.org/img/wn/${icon}.png" alt="weather icon">
            `;
            weatherDataEl.querySelector(".temperature h2").textContent = temperature;
            weatherDataEl.querySelector(".weather-status p").textContent = description;
            weatherDataEl.querySelector(".weather-review").innerHTML = details.map((detail)=> `<div class="review"><p>${detail}</p></div>`).join("");

            
    } catch (error) {
            weatherDataEl.querySelector(".icon").innerHTML = "";
            weatherDataEl.querySelector(".temperature h2").textContent = "";
            weatherDataEl.querySelector(".weather-status p").textContent = "Try again something went wrong";
            weatherDataEl.querySelector(".weather-review").innerHTML = "";
        
    }
}
