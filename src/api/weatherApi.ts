import axios from "axios";

const API_KEY = "b83857f080e44e808b3202750260202";

export const getWeatherByCity = async (city: string) => {
  const res = await axios.get(
    `https://api.weatherapi.com/v1/current.json`,
    {
      params: {
        key: API_KEY,
        q: city,
      },
    }
  );

  return res.data;
};
