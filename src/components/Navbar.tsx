import { AppBar, Toolbar, Typography, IconButton } from "@mui/material";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { useContext } from "react";
import { useTheme } from "@mui/material/styles";
import { ColorModeContext } from "../theme/CustomThemeProvider";

export default function Navbar() {
  const theme = useTheme();
  const { toggleColorMode } = useContext(ColorModeContext);

  return (
    <AppBar
      position="static"
      sx={{
        background:
          theme.palette.mode === "light"
            ? "linear-gradient(45deg,#9575CD,#7C4DFF)"
            : "#2A0944",
      }}
      elevation={6}
    >
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Weather App ☀️
        </Typography>

        <IconButton color="inherit" onClick={toggleColorMode}>
          {theme.palette.mode === "dark" ? (
            <LightModeIcon />
          ) : (
            <DarkModeIcon />
          )}
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}
