import React from 'react';
import { Box, Typography, Paper, Accordion, AccordionSummary, AccordionDetails, Chip, Stack } from '@mui/material';
import { ExpandMore, Code, Palette, Layers } from '@mui/icons-material';

const About = () => {
  const technologies = [
    'React', 'React Router', 'Material-UI', 'Vite', 'JavaScript', 'CSS3'
  ];

  return (
    <Box>
      {/* Header */}
      <Paper
        elevation={0}
        sx={{
          background: 'linear-gradient(135deg, rgba(228, 179, 99, 0.1), rgba(22, 199, 154, 0.1))',
          p: 5,
          mb: 4,
          borderRadius: '24px',
          border: '1px solid rgba(15, 52, 96, 0.1)',
        }}
      >
        <Typography 
          variant="h2" 
          sx={{ 
            fontFamily: '"Playfair Display", serif',
            fontWeight: 700,
            mb: 2,
            color: '#1a1a2e'
          }}
        >
          About This Project
        </Typography>
      </Paper>

      <Box sx={{ mb: 4 }}>
        <Typography 
          variant="h5" 
          sx={{ 
            fontFamily: '"Playfair Display", serif',
            mb: 2,
            color: '#1a1a2e',
            fontWeight: 600
          }}
        >
          Technologies Used
        </Typography>
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          {technologies.map((tech, index) => (
            <Chip
              key={index}
              label={tech}
              sx={{
                background: 'linear-gradient(135deg, #0f3460, #1a1a2e)',
                color: 'white',
                fontWeight: 500,
                px: 1,
                py: 2.5,
                fontSize: '14px',
                letterSpacing: '0.3px',
                transition: 'all 0.3s',
                '&:hover': {
                  transform: 'scale(1.05)',
                  boxShadow: '0 4px 12px rgba(15, 52, 96, 0.3)',
                }
              }}
            />
          ))}
        </Stack>
      </Box>
    </Box>
  );
};

export default About;
