import CustomThemeProvider from "./theme/CustomThemeProvider";
import WeatherPage from "./pages/WeatherPage";

function App() {
  return (
    <CustomThemeProvider>
      <WeatherPage />
    </CustomThemeProvider>
  );
}

export default App;
