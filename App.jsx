import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Box, CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import TopBar from './components/TopBar';
import NavMenu from './components/NavMenu';
import Home from './pages/Home';
import About from './pages/About';
import Quote from './pages/Quote.jsx';
import NotFound from './pages/NotFound';

// Create custom Material-UI theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#0f3460',
    },
    secondary: {
      main: '#16c79a',
    },
    background: {
      default: '#fefefe',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Source Sans 3", sans-serif',
    h1: {
      fontFamily: '"Playfair Display", serif',
    },
    h2: {
      fontFamily: '"Playfair Display", serif',
    },
    h3: {
      fontFamily: '"Playfair Display", serif',
    },
    h4: {
      fontFamily: '"Playfair Display", serif',
    },
    h5: {
      fontFamily: '"Playfair Display", serif',
    },
    h6: {
      fontFamily: '"Playfair Display", serif',
    },
  },
  shape: {
    borderRadius: 12,
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Box sx={{ display: 'flex', minHeight: '100vh' }}>
          <TopBar />
          
          {/* Main content area */}
          <Box
            component="main"
            sx={{
              flexGrow: 1,
              p: 4,
              mt: 8,
              mr: '280px', // Width of the drawer
              backgroundColor: '#fefefe',
              minHeight: '100vh',
            }}
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/quote" element={<Quote />} /> 
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Box>

          <NavMenu />
        </Box>
      </Router>
    </ThemeProvider>
  );
}

export default App;
