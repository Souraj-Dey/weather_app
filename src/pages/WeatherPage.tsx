import { Container, Box } from "@mui/material";
import { useState } from "react";
import Navbar from "../components/Navbar";
import WeatherForm from "../components/WeatherForm";
import WeatherCard from "../components/WeatherCard";
import { getWeatherByCity } from "../api/weatherApi";

export default function WeatherPage() {
  const [weather, setWeather] = useState<any>(null);

  const handleSearch = async (city: string) => {
    if (!city) return;

    const data = await getWeatherByCity(city);
    setWeather(data);
  };

  return (
    <>
      <Navbar />

      <Container maxWidth="md">
        <Box
          mt={8}
          display="flex"
          flexDirection="column"
          alignItems="center"
          gap={5}
        >
          <WeatherForm onSearch={handleSearch} />

          {weather && <WeatherCard data={weather} />}
        </Box>
      </Container>
    </>
  );
}
