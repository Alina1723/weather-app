function updateTemperature(response) {
  let cityElement = document.querySelector("#current-city");
  let currentTemperature = document.querySelector("#current-temp-value");
  let newTemperature = response.data.temperature.current;
  let city = response.data.city;
  cityElement.innerHTML = city;
  currentTemperature.innerHTML = Math.round(newTemperature);
  console.log(response);
}

function search(event) {
  event.preventDefault();
  let searchInputElement = document.querySelector("#search-input");
  let city = searchInputElement.value;
  let apiKey = "de2o6a7354a9ebbc12abf998t40de9e9";
  let apiUrl = `https://api.shecodes.io/weather/v1/current?query=${city}&key=${apiKey}&units=metric`;
  axios.get(apiUrl).then(updateTemperature);
}

let now = new Date();
let days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
let day = days[now.getDay()];
let hours = now.getHours();
let minutes = now.getMinutes();
if (minutes < 10) {
  minutes = `0${now.getMinutes()}`;
}
if (hours < 10) {
  hours = `0${now.getHours()}`;
}
let today = document.querySelector("#current-date");
today.innerHTML = `${day} ${hours}:${minutes}`;
