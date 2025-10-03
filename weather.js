document.addEventListener('DOMContentLoaded', () => {
    const initialmsg = document.querySelector(".initialmsg")
    const result = document.querySelector(".result")
    const searchbox = document.querySelector('.searchbox input');
    const searchBtn = document.querySelector('.searchbox button');
    const weatherImg = document.querySelector('.weather .icon img');
    const weatherSituation = document.querySelector(".weather .icon span");
    const cityname = document.querySelector('.weather .cityname');
    const temp = document.querySelector('.temp .current span');
    const hiAndLowTemp = document.querySelector('.temp .hi-low');
    const windSpeed = document.querySelector('.windspeed .value');
    const humidity = document.querySelector('.humidity .value');
    const lat = document.querySelector(".coords .lat");
    const lon = document.querySelector(".coords .lon");
    const WeatherCondition = ["clear","clouds","snow","rain","drizzle","mist"];
    const weatherConditionImg = [
        clear = {
            image : "./clear weather.png"
        },
        clouds = {
            image : "./cloudy.png"      
        },
        snow = {
            image : "./snow.png"
        },
        rain = {
            image : "./rainy.png"
        },
        drizzle = {
            image : "./drizzle.png"
        },
        mist = {
            image : "./mist.png"
        }
    ]
    // console.log(weatherConditionImg[0].image)
    // let index_of_weather = WeatherCondition.indexOf("Clouds".toLowerCase())
    // console.log(index_of_weather);


    let api_key = "d908a0fb736e862c723f17be7512ff7e";
    let api = `https://api.openweathermap.org/data/2.5/weather?&appid=${api_key}&units=metric`;
    searchBtn.addEventListener('click', checkWeather);
    async function checkWeather() {
        if(searchbox.value){
            let city = searchbox.value;
            let url = api + `&q=${city}`;
            let response = await fetch(url);
            let data = await response.json();
            console.log(data);
            if(data.cod === "404"){
                initialmsg.textContent = "Invalid City Name";
                result.style.display = "none";
                initialmsg.style.display = "block";
            }else if(data.cod === 200){
                initialmsg.style.display = "none";
                result.style.display = "flex";
                cityname.textContent = searchbox.value;
                weatherSituation.textContent = data.weather[0].main; 
                let index_of_weather = WeatherCondition.indexOf(weatherSituation.textContent.toLowerCase())
                weatherImg.src = weatherConditionImg[index_of_weather].image;
                temp.textContent = data.main.temp;
                hiAndLowTemp.textContent = "high:"+data.main.temp_max+"°C | low:"+data.main.temp_min+"°C";
                windSpeed.textContent = data.wind.speed+"m/s";
                humidity.textContent = data.main.humidity+"%";
                lat.textContent = "Lat:"+data.coord.lat+"°N";
                lon.textContent = "Long:"+data.coord.lon+"°E";
            }else if(data.cod === 401){
                initialmsg.textContent = "Invalid Api Key";
                result.style.display = "none";
                initialmsg.style.display = "block";
            }
            
        }
    }
});