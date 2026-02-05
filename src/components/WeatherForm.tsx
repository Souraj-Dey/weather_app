import { TextField, Button, Box } from "@mui/material";
import { useState } from "react";

export default function WeatherForm({
  onSearch,
}: {
  onSearch: (city: string) => void;
}) {
  const [city, setCity] = useState("");

  return (
    <Box display="flex" gap={2}>
      <TextField
        label="Enter city"
        variant="outlined"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <Button
        variant="contained"
        onClick={() => onSearch(city)}
        sx={{
          background: "linear-gradient(45deg,#7C4DFF,#B388FF)",
          paddingX: 4,
        }}
      >
        Search
      </Button>
    </Box>
  );
}
