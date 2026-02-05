import { Routes, Route } from "react-router-dom";
import WeatherPage from "../pages/WeatherPage";

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<WeatherPage />} />
  </Routes>
);

export default AppRoutes;
