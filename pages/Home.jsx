import { Box, Typography, Paper, Grid, Card, CardContent } from '@mui/material';

const Home = () => {
  return (
    <Box>
      <Paper
        elevation={0}
        sx={{
          background: 'linear-gradient(135deg, #0f3460 0%, #1a1a2e 100%)',
          color: 'white',
          p: 6,
          mb: 4,
          borderRadius: '24px',
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: -50,
            right: -50,
            width: 200,
            height: 200,
            background: 'radial-gradient(circle, rgba(228, 179, 99, 0.15), transparent)',
            borderRadius: '50%',
          }
        }}
      >
        <Typography 
          variant="h2" 
          sx={{ 
            fontFamily: '"Playfair Display", serif',
            fontWeight: 700,
            mb: 2,
            position: 'relative',
            zIndex: 1
          }}
        >
          Home Page
        </Typography>
      </Paper>

      <Typography 
          variant="h6" 
          sx={{ 
            fontWeight: 300,
            opacity: 0.9,
            maxWidth: '600px',
            lineHeight: 1.8,
            position: 'relative',
            zIndex: 1
          }}
        >
          Quote app
        </Typography>
    </Box>
  );
};

export default Home;
