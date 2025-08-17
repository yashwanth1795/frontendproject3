import React, { Component } from 'react';
import axios from 'axios';
import './css/Page1.css';

export default class Page1 extends Component {
  constructor(props) {
    super(props);
    this.state = {
      city: '',
      weather: null
    };
  }

  handleChange = (e) => {
    this.setState({ city: e.target.value });
  };

  getWeather = () => {
    const apiKey = '33e3e340807eed98b09a65c0d2ff78a8'; // ✅ Use your actual API key
    axios
      .get(`https://api.openweathermap.org/data/2.5/weather?q=${this.state.city}&appid=${apiKey}&units=metric`)
      .then((res) => {
        this.setState({ weather: res.data });
      })
      .catch((err) => {
        console.error('Error fetching weather data:', err);
      });
  };

  render() {
    return (
      <div className="weather-container">
        <h1>Weather App</h1>
        <input
          type="text"
          placeholder="Enter city"
          onChange={this.handleChange}
        />
        <button onClick={this.getWeather}>Get Weather</button>

        {this.state.weather && (
          <div className="weather-info">
            <h2>{this.state.weather.name}</h2>
            <p>Temperature: {this.state.weather.main.temp} °C</p>
            <p>{this.state.weather.weather[0].description}</p>
          </div>
        )}
      </div>
    );
  }
}