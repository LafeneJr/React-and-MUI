import '@fontsource/roboto/100.css';
import '@fontsource/roboto/200.css';
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import { Box, createTheme, Stack, ThemeProvider, type PaletteMode } from '@mui/material';
import { Sidebar } from './components/Sidebar';
import { Rightbar } from './components/Rightbar';
import { Feeds } from './components/Feeds';
import { Navbar } from './components/Navbar';
import { Add } from './components/Add';
import { useState } from 'react';

function App() {

  const [mode, setMode] = useState<PaletteMode>("light")

  const darkTheme = createTheme ({
    palette:{
      mode: mode,
    },
  });

  return (
    <ThemeProvider theme={darkTheme}>
    <Box sx={{ bgcolor: "background.default", color: "text.primary" }}>
      <Navbar />
      <Stack
      direction= "row"
      spacing={2}
      justifyContent="space-between"
      >
        <Sidebar setMode={setMode} mode={mode}/>
        <Feeds />
        <Rightbar />
      </Stack>
        <Add />
    </Box>
    </ThemeProvider>
  )
}

export default App
