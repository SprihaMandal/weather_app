let inputEle = document.querySelector('.inputElement');
let cityName = document.querySelector('.city-name');
let dateTime = document.querySelector('.date-time');
let weatherText = document.querySelector('.weather-text');
let weatherIcon = document.querySelector('.weather-icon');
let tempText = document.querySelector('.temp-text');
let minMax = document.querySelector('.min-max');
let feelsLike = document.getElementById('feels');
let humid = document.getElementById('humidity');
let windEle = document.getElementById('wind');
let pressure = document.getElementById('pressure');
let printIcon = document.getElementById('printer');

const appKey = '2a39838c3801d2990c08641c0fc7a9c3';
let inputCity = 'delhi';

const getApi = (inputCity, apiKey) => {
    let apiUrl = `http://api.openweathermap.org/data/2.5/weather?q=${inputCity}&appid=${appKey}`;
    return apiUrl;

};
function getWeatherIcon(weatherType) {
    switch (weatherType.toLowerCase()) {
        case 'clear':
        case 'sunny':
            return '<i class="fa-solid fa-sun"></i>';
        case 'clouds':
        case 'cloudy':
            return '<i class="fa-solid fa-cloud"></i>';
        case 'rain':
        case 'drizzle':
            return '<i class="fa-solid fa-cloud-showers-heavy"></i>';
        case 'thunderstorm':
            return '<i class="fa-solid fa-bolt"></i>';
        case 'snow':
            return '<i class="fa-solid fa-snowflake"></i>';
        case 'mist':
        case 'fog':
        case 'haze':
            return '<i class="fa-solid fa-smog"></i>';
        default:
            return '<i class="fa-solid fa-question"></i>'; // fallback icon
    }
}


const showData = (data) => {
    const { weather, main, wind } = data;
    cityName.innerText = inputCity.charAt(0).toUpperCase() + inputCity.slice(1);
    dateTime.innerText = (new Date()).toLocaleString();
    weatherText.innerText = weather[0].main;
    weatherIcon.innerHTML = getWeatherIcon(weather[0].main);
    tempText.innerText = main.temp + ' F';
    minMax.innerText = `Min ${main.temp_min} F | Max ${main.temp_max} F`;
    feelsLike.innerText = `${main.feels_like} F`;
    humid.innerText = `${main.humidity}%`
    windEle.innerText = `${wind.speed} km/hr`;
    pressure.innerText = `${main.pressure} hgpa`
}

const fetchWeather = async (inputCity, appKey) => {
    try {
        const res = await fetch(getApi(inputCity, appKey));
        const data = await res.json();
        console.log(data);
        showData(data);
    } catch (error) {
        console.log(error);
    }
};


inputEle.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        const city = event.target.value.trim();
        if (city) {
            console.log("User entered:", city);
            inputCity = city;
            inputEle.value = '';
            fetchWeather(city, appKey);
        }
    }
});

printIcon.addEventListener('click',(e)=>{
    window.print();

});



fetchWeather(inputCity, appKey);