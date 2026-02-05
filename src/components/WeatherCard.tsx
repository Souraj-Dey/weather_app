import { Card, CardContent, Typography, Box } from "@mui/material";
import { useTheme } from "@mui/material/styles";

export default function WeatherCard({ data }: any) {
  const theme = useTheme();

  return (
    <Card
      sx={{
        width: "100%",
        maxWidth: 520,
        borderRadius: 6,

        backdropFilter: "blur(18px)",

        background:
          theme.palette.mode === "light"
            ? "rgba(255,255,255,0.75)"
            : "rgba(20,20,20,0.85)",

        boxShadow: "0 12px 45px rgba(0,0,0,0.35)",
      }}
    >
      <CardContent>
        <Typography variant="h5" fontWeight="bold">
          {data.location.name}, {data.location.country}
        </Typography>

        <Box display="flex" alignItems="center" gap={3} mt={2}>
          <img src={data.current.condition.icon} width={95} />

          <Typography variant="h2" fontWeight="bold">
            {data.current.temp_c}°C
          </Typography>
        </Box>

        <Typography mt={2}>
          {data.current.condition.text}
        </Typography>

        <Typography>
          Humidity: {data.current.humidity}%
        </Typography>
      </CardContent>
    </Card>
  );
}
