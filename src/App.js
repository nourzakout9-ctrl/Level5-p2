import { Button, createTheme, CssBaseline, Menu, MenuItem, ThemeProvider } from "@mui/material";
import AppBarr from "./component/AppBarr";
import React, { useRef, useState } from "react";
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
    const [isOpen, setisOpen] = useState(false);
    const closeMenu = () => {
        setisOpen(false)
    }
    const inputElement = useRef(null);
  return (
     <ThemeProvider  theme={theme}>
      <CssBaseline />
      <AppBarr/>
    <div className="App">
      <Button variant="text" color="primary"
      onClick={() => {
          localStorage.setItem("currentMode",
                theme.palette.mode === "light"? "dark" : "light"
              )
              setMyMode(theme.palette.mode === "light" ? "dark" : "light");
      }
      }>Change Theme</Button>

      <Button ref={inputElement}
      sx={{marginLeft: "100px"}}
       variant="contained"
        onClick={() => {
          setisOpen(!isOpen)
        }}
        
      >
        open menu
      </Button>

      <Menu
        id="basic-menu"
        anchorEl={inputElement.current}
        open={isOpen}
        onClose={() => {
        closeMenu()
        }
        }
        slotProps={{
          list: {
            'aria-labelledby': 'basic-button',
          },
        }}
      >
        <MenuItem onClick={closeMenu}>Profile</MenuItem>
        <MenuItem onClick={closeMenu}>My account</MenuItem>
        <MenuItem onClick={closeMenu}>Logout</MenuItem>
      </Menu>
    </div>
  </ThemeProvider>
  );
}

export default App;