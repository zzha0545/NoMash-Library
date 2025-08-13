<template>
  <div class="container">
    <div class="header">
      <h1>WEATHER APP</h1>
      <div class="search-bar">
        <input 
          type="text" 
          v-model="city"
          placeholder="Enter city name"
          class="search-input"
        />
        <button @click="searchByCity" class="search-button">
          Search
        </button>
      </div>
    </div>

    <main>
      <div v-if="weatherData" class="weather-info">
        <h2>
          {{ weatherData.name }}, {{ weatherData.sys.country }}
        </h2>
        <div class="weather-details">
          <img :src="iconUrl" alt="Weather Icon" />
          <p class="temperature">{{ temperature }} °C</p>
        </div>
        <span class="description">{{ weatherData.weather[0].description }}</span>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import axios from 'axios'

const apikey = '51eef16010bb5c3bdbbd91f36570cb16'
const city = ref('')
const weatherData = ref(null)

const temperature = computed(() => {
  return weatherData.value
    ? Math.round(weatherData.value.main.temp - 273.15)
    : null
})

const iconUrl = computed(() => {
  return weatherData.value
    ? `http://openweathermap.org/img/w/${weatherData.value.weather[0].icon}.png`
    : null
})

const searchByCity = async () => {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city.value}&appid=${apikey}`
    const response = await axios.get(url)
    weatherData.value = response.data
  } catch (error) {
    console.error('Error fetching weather data:', error)
    alert('Error fetching weather data. Please check the city name and try again.')
  }
}

// 获取当前位置的天气
const fetchCurrentLocationWeather = () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const { latitude, longitude } = position.coords
      try {
        const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apikey}`
        const response = await axios.get(url)
        weatherData.value = response.data
      } catch (error) {
        console.error('Error fetching weather data:', error)
      }
    })
  }
}

// 页面加载时获取当前位置天气
fetchCurrentLocationWeather()
</script>

<style scoped>
.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.header {
  text-align: center;
  margin-bottom: 2rem;
}

.search-bar {
  margin-top: 20px;
  margin-bottom: 2rem;
}

.search-input {
  padding: 10px;
  width: 200px;
  margin-right: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.search-button {
  padding: 10px 20px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.search-button:hover {
  background-color: #0056b3;
}

.weather-info {
  text-align: center;
  padding: 2rem;
  background-color: #f8f9fa;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.weather-details {
  margin: 1rem 0;
}

.temperature {
  font-size: 2rem;
  font-weight: bold;
  margin: 0.5rem 0;
}

.description {
  text-transform: capitalize;
  color: #666;
}
</style>
