'use client';
import { useState, useEffect } from 'react';
import { Cloud, CloudRain, Droplets, Thermometer, MapPin, Loader2 } from 'lucide-react';
import { Card } from '@/components/ui/Card';

export function WeatherWidget() {
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useState('Detecting location...');

  useEffect(() => {
    // Default to Ludhiana, Punjab (or change to your default city)
    let lat = 30.9010;
    let lon = 75.8573;
    let cityName = 'Ludhiana, Punjab';

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          lat = position.coords.latitude;
          lon = position.coords.longitude;
          setLocation('Your Location');
          fetchWeather(lat, lon);
        },
        () => {
          setLocation(cityName);
          fetchWeather(lat, lon);
        }
      );
    } else {
      setLocation(cityName);
      fetchWeather(lat, lon);
    }
  }, []);

  const fetchWeather = async (lat: number, lon: number) => {
    try {
      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,precipitation&daily=precipitation_probability_max&timezone=auto`
      );
      const data = await res.json();
      setWeather(data);
    } catch (error) {
      console.error('Weather fetch failed:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Card className="p-6 flex items-center justify-center gap-3 bg-gradient-to-br from-sky-50 to-blue-50 border-sky-100">
        <Loader2 className="w-5 h-5 text-sky-600 animate-spin" />
        <span className="text-sky-800 font-medium">Fetching weather data...</span>
      </Card>
    );
  }

  if (!weather) return null;

  const current = weather.current;
  const daily = weather.daily;

  return (
    <Card className="p-6 bg-gradient-to-br from-sky-50 to-blue-50 border-sky-100">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-sky-600" />
          <h3 className="font-display font-bold text-lg text-sky-900">{location}</h3>
        </div>
        <span className="text-xs font-semibold bg-sky-200 text-sky-800 px-2 py-1 rounded-full">Live</span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white rounded-lg shadow-sm">
            <Thermometer className="w-5 h-5 text-orange-500" />
          </div>
          <div>
            <p className="text-xs text-sky-700">Temperature</p>
            <p className="font-bold text-sky-900">{current.temperature_2m}°C</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white rounded-lg shadow-sm">
            <Droplets className="w-5 h-5 text-blue-500" />
          </div>
          <div>
            <p className="text-xs text-sky-700">Humidity</p>
            <p className="font-bold text-sky-900">{current.relative_humidity_2m}%</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white rounded-lg shadow-sm">
            <CloudRain className="w-5 h-5 text-indigo-500" />
          </div>
          <div>
            <p className="text-xs text-sky-700">Today's Rain</p>
            <p className="font-bold text-sky-900">{daily.precipitation_probability_max[0]}%</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white rounded-lg shadow-sm">
            <Cloud className="w-5 h-5 text-gray-500" />
          </div>
          <div>
            <p className="text-xs text-sky-700">Tomorrow</p>
            <p className="font-bold text-sky-900">{daily.precipitation_probability_max[1]}% Rain</p>
          </div>
        </div>
      </div>
      
      {daily.precipitation_probability_max[0] > 60 && (
        <div className="bg-amber-100 border border-amber-200 rounded-lg p-3 flex items-start gap-2">
          <CloudRain className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-amber-900 font-medium">
            ⚠️ High chance of rain today! Delay pesticide spraying and fertilizer application.
          </p>
        </div>
      )}
    </Card>
  );
}
