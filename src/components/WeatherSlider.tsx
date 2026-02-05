import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import WeatherCard from "./WeatherCard";
import type { WeatherResponse } from "../types/weather";

const WeatherSlider = ({ citiesWeather }: { citiesWeather: WeatherResponse[] }) => {
  if (citiesWeather.length === 0) return null;

  return (
    <Swiper
      modules={[Navigation, Pagination]}
      slidesPerView={1}
      navigation
      pagination={{ clickable: true }}
      style={{ padding: "40px 0" }}
    >
      {citiesWeather.map((weather, index) => (
        <SwiperSlide key={index}>
          <WeatherCard data={weather} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default WeatherSlider;
