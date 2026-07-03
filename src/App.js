import {
  Box,
  createTheme,
  CssBaseline,
  Stack,
  ThemeProvider,
  Typography,
} from "@mui/material";
import AddPost from "component/AddPost";
import AppBarr from "component/AppBarr";
import MyList from "component/MyList";
import Posts from "component/Posts";
import Section3 from "component/Section3";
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
  const theme = React.useMemo(() => createTheme(getDesignTokens(mode)), [mode]);
  const [showList, setShowList] = useState("none");
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
<Box className={theme.palette.mode}>
        <AppBarr {...{ showList, setShowList }}/>
        <Stack sx={{ flexDirection: "row" }}>
          <MyList {...{ setMyMode, theme, showList, setShowList }} />
         <Posts/>
          {/* <Typography sx={{ flexGrow: "2" }} variant="body1" color="initial">
            Section 3
          </Typography> */}
          <Section3 theme={theme}/>
        </Stack>
        <AddPost/>
</Box>
    </ThemeProvider>
  );
}

export default App;