const apiKey = "aa1766aaffd98ad6f001af4485501f1e";
const  cityInput = document.getElementById("city-input");
const getWeatherInfo =document.querySelector("form");
const weatherDataEl =document.querySelector(".weather-data");

getWeatherInfo.addEventListener("submit", (event)=>{
    event.preventDefault();
    const cityValue = cityInput.value;
    getWeather(cityValue)
})
async function getWeather(cityValue){
    try {
            const response = await fetch(`http://api.openweathermap.org/data/2.5/weather?q=${cityValue}&appid=${apiKey}&units=metric`)
            if(!response.ok){
                throw new Error("Something went wronf");
            }
            const data = await response.json();
            
            console.log(data);
            const temperature = Math.round(data.main.temp);
            const description = data.weather[0].description;
            const icon = data.weather[0].icon;
            const details = [
                `Feel like: ${Math.round(data.main.feel_like)}`,
                `Humidity: ${Math.round(data.main.humidity)}`,
                `wind Speed: ${Math.round(data.main.wind.speed)}`
            ];
            console.log(data.main.temp);
            
            weatherDataEl.querySelector(".icon").innerHTML = `
            <img src="http://openweathermap.org/img/wn/${icon}.png" width="40" alt="weather icon">
            `;
            weatherDataEl.querySelector(".temperature h2").innerHTML = temperature;
            weatherDataEl.querySelector(".weather-status p").innerHTML = description;
            weatherDataEl.querySelector(".weather-review .feel-like p")

            
    } catch (error) {
        
    }
}
