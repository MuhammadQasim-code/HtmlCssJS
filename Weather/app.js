let searchBox = document.getElementById("searchBox")
let searchBtn = document.querySelector(".searchBtn")
let box = document.querySelector(".box")
let temperatureBox = document.querySelector(".temperatureBox")
let clouds = document.querySelector(".clouds")
let pressure = document.querySelector(".pressure")
let humidity = document.querySelector(".humidity")
let visibility = document.querySelector(".visibility")
let windSpeed = document.querySelector(".windSpeed")
let cloudsText = document.querySelector(".cloudsText")
let pressureText = document.querySelector(".pressureText")
let humidityText = document.querySelector(".humidityText")
let visibilityText = document.querySelector(".visibilityText")
let windText = document.querySelector(".windText")

searchBtn.addEventListener("click", fetchData)


let body = document.body;


function setWeatherBackground(weatherType) {
        if(weatherType === "Smoke"){
        body.style.background = "linear-gradient(135deg, #2b2b2b, #444444, #6e6e6e, #9e9e9e)";
    }
    else if(weatherType === "Clear"){
        body.style.background = "linear-gradient(90deg,#61adb3,#66a6ff,#3a7bd5)";
    }
    else if(weatherType === "Clouds"){
        body.style.background = "linear-gradient(90deg,#b0c4de,#778899,#708090)";
    }
    else if(weatherType === "Rain"){
        body.style.background = "linear-gradient(90deg,#4a6fa5,#2b3e50,#1f2a38)";
    }else if(weatherType === "Mist"){
        body.style.background = "linear-gradient(135deg, #d3d3d3, #c0c0c0, #a9a9a9, #808080)";
    }
}


async function fetchData() {
    pressureText.style.display = "none"
    cloudsText.style.display = "none"
    humidityText.style.display = "none"
    visibilityText.style.display = "none"
    windText.style.display = "none"
    clouds.querySelector(".cloudNos")?.remove()
    pressure.querySelector(".pressureValue")?.remove()
    humidity.querySelector(".humidPercent")?.remove()
    visibility.querySelector(".visibPercent")?.remove()
    windSpeed.querySelector(".wind")?.remove()

    let interval;
    clearInterval(interval)

    box.innerHTML = ''
    temperatureBox.innerHTML = ""
    let city = searchBox.value
    if(city === ""){
        alert("Enter the country")
    }
    let API = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=a0f72ad8b45b9efcbf9233c8cb64ffc2&units=metric`

    let response = await fetch(API)
    let data = await response.json()

    let h2 = document.createElement("h2")
    h2.className = ("daydate")
    h2.innerHTML = `${data.name} ,${data.sys.country}`


    let h3 = document.createElement("h3")
    let timestamp = data.dt
    let date = new Date(timestamp * 1000)
    let daydate = date.toLocaleDateString("en-US", {
        weekday: "long",
        month: "short",
        day: "numeric"
    })
    h3.className = ("daydate")
    h3.innerHTML = `${daydate}`

    let time = document.createElement("h1")
    interval =  setInterval(()=>{
        let now = new Date()
        let setTime =  now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

        time.innerHTML = setTime
    },0)
    
    
    
    box.append(h2,h3,time)
    
    let weather = document.createElement("p")
    weather.className = "weather"
    let weatherType = data.weather[0].main
    weather.innerHTML = weatherType
    
    let temp = document.createElement("p")
    temp.className = "temp"
    temp.innerHTML = `${Math.ceil(data.main.temp)}°C `
    let feelsLike = document.createElement("p")
    feelsLike.className = "feelslike"
    feelsLike.innerHTML = `Feels Like ${Math.ceil(data.main.feels_like)}°C `
    temperatureBox.append(weather,temp,feelsLike)
    
    let cloudNos = document.createElement("p")
    cloudNos.className = "cloudNos"
    cloudNos.innerHTML = data.clouds.all
    clouds.append(cloudNos)
    cloudsText.style.display = "inline-block"
    
    let pressureValue = document.createElement("p")
    pressureValue.className = "pressureValue"
    pressureValue.innerHTML = `${data.main.pressure} hPA`
    pressure.append(pressureValue)
    pressureText.style.display = "inline-block"


    let humidPercent = document.createElement("p")
    humidPercent.className = "humidPercent"
    humidPercent.innerHTML = `${data.main.humidity}%`
    humidity.append(humidPercent)
    humidityText.style.display = "inline-block"
    
    let visibPercent = document.createElement("p")
    visibPercent.className = "visibPercent"
    visibPercent.innerHTML = `${data.visibility / 1000}km`
    visibility.append(visibPercent)
    visibilityText.style.display = "inline-block"
    
    
    let wind = document.createElement("p")
    wind.className = "wind"
    wind.innerHTML = `${data.wind.speed} m/s`
    windSpeed.append(wind)
    windText.style.display = "inline-block"
    
    
  

setWeatherBackground(weatherType)

console.log(data)
    
    searchBox.value = ""
}
