import { IntlShape } from 'react-intl';

export const fetchWeather = async (city: string, intl: IntlShape) => {
  const apiKey = '4018e37448565e06b6d823e8803c1dda'; // Ersetze durch deinen API-Schlüssel
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(apiUrl);

    const data = await response.json();
    return intl.formatMessage(
      { id: 'commands.weatherResult' },
      {
        city: data.name,
        temp: data.main.temp,
        weather: data.weather[0].description,
        humidity: data.main.humidity,
        wind: data.wind.speed,
      }
    );
  } catch (error) {
    return `${intl.formatMessage({ id: 'commands.weatherError' })}: ${(error as Error).message}`;
  }
};
