import React from 'react';
import { Box, Typography, Button, Paper } from '@mui/material';
import { Home, ErrorOutline } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 'calc(100vh - 200px)',
      }}
    >
      <Paper
        elevation={0}
        sx={{
          p: 6,
          textAlign: 'center',
          borderRadius: '24px',
          background: 'linear-gradient(135deg, rgba(228, 179, 99, 0.05), rgba(22, 199, 154, 0.05))',
          border: '2px solid rgba(15, 52, 96, 0.1)',
          maxWidth: '600px',
        }}
      >
        <Box
          sx={{
            width: 120,
            height: 120,
            margin: '0 auto 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #0f3460, #1a1a2e)',
            boxShadow: '0 8px 24px rgba(15, 52, 96, 0.2)',
          }}
        >
          <ErrorOutline sx={{ fontSize: 64, color: '#e4b363' }} />
        </Box>

        <Typography
          variant="h1"
          sx={{
            fontFamily: '"Playfair Display", serif',
            fontWeight: 700,
            mb: 2,
            color: '#1a1a2e',
            fontSize: '72px',
          }}
        >
          404
        </Typography>

        <Typography
          variant="h4"
          sx={{
            fontFamily: '"Playfair Display", serif',
            fontWeight: 600,
            mb: 2,
            color: '#0f3460',
          }}
        >
          Page Not Found
        </Typography>

        <Button
          variant="contained"
          startIcon={<Home />}
          onClick={() => navigate('/')}
          sx={{
            background: 'linear-gradient(135deg, #0f3460, #1a1a2e)',
            color: 'white',
            px: 4,
            py: 1.5,
            borderRadius: '12px',
            textTransform: 'none',
            fontSize: '16px',
            fontWeight: 500,
            letterSpacing: '0.5px',
            boxShadow: '0 4px 12px rgba(15, 52, 96, 0.3)',
            transition: 'all 0.3s',
            '&:hover': {
              background: 'linear-gradient(135deg, #1a1a2e, #0f3460)',
              transform: 'translateY(-2px)',
              boxShadow: '0 6px 16px rgba(15, 52, 96, 0.4)',
            },
          }}
        >
          Return Home
        </Button>
      </Paper>
    </Box>
  );
};

export default NotFound;
