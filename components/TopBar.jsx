import { AppBar, Toolbar, Typography, Box, useScrollTrigger } from '@mui/material';

const TopBar = () => {
  return (
    <AppBar 
      position="fixed" 
      sx={{ 
        zIndex: (theme) => theme.zIndex.drawer + 1,
        background: 'linear-gradient(135deg, #1a1a2e 0%, #0f3460 100%)',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography 
            variant="h5" 
            sx={{ 
              fontFamily: '"Playfair Display", serif',
              fontWeight: 700,
              letterSpacing: '0.5px',
              background: 'linear-gradient(45deg, #e4b363, #16c79a)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Quote App
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default TopBar;
