// pages/index.tsx
"use client"
import { useState } from "react";

interface WeatherData {
  temp: number;
  description: string;
  icon: string;
}

export default function Home() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [error, setError] = useState("");

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setWeather(null);

    try {
      // Obtener coordenadas de la ciudad
      const geoRes = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=7763ed4942e0c27a756ff15360a73c96`
      );
      const geoData = await geoRes.json();

      if (!geoData.length) {
        setError("Ciudad no encontrada");
        return;
      }

      const { lat, lon } = geoData[0];

      // Obtener datos del clima
      const weatherRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=7763ed4942e0c27a756ff15360a73c96`
      );
      const weatherData = await weatherRes.json();

      setWeather({
        temp: weatherData.main.temp,
        description: weatherData.weather[0].description,
        icon: `https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`,
      });
    } catch (err) {
      setError("Ocurrió un error al obtener el clima");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-blue-50 p-4">
      <h1 className="text-3xl font-bold mb-6">Clima de tu ciudad</h1>

      <form onSubmit={handleSearch} className="flex mb-6">
        <input
          type="text"
          placeholder="Ingresa una ciudad"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="border rounded-l px-4 py-2 focus:outline-none"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded-r hover:bg-blue-600"
        >
          Buscar
        </button>
      </form>

      {error && <p className="text-red-500">{error}</p>}

      {weather && (
        <div className="text-center bg-white p-6 rounded shadow">
          <img src={weather.icon} alt={weather.description} className="mx-auto" />
          <p className="text-2xl font-bold">{weather.temp}°C</p>
          <p className="capitalize">{weather.description}</p>
        </div>
      )}
    </div>
  );
}
