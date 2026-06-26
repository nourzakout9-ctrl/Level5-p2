import { Button, createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import React, { useState } from "react";
import getDesignTokens from "styles/Theme";

function App() {
   const [mode, setMyMode] = useState(
    localStorage.getItem("currentMode") === null
      ? "dark"
      : localStorage.getItem("currentMode") === "light"
        ? "light"
        : "dark",
  );
    const theme = React.useMemo(() => 
    createTheme(getDesignTokens(mode)), [mode])
  return (
     <ThemeProvider  theme={theme}>
      <CssBaseline />
    <div className="App">
      <Button variant="text" color="primary"
      onClick={() => {
          localStorage.setItem("currentMode",
                theme.palette.mode === "light"? "dark" : "light"
              )
              setMyMode(theme.palette.mode === "light" ? "dark" : "light");
      }
      }>Change Theme</Button>
    </div>
  </ThemeProvider>
  );
}

export default App;
