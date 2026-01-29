import {
  Box,
  Typography,
  Paper,
  Button,
  CircularProgress,
  Alert,
  Card,
  CardContent,
  Stack,
  Divider,
  Chip
} from '@mui/material';
import { FormatQuote, Refresh } from '@mui/icons-material';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

const API_KEY = import.meta.env.VITE_API_NINJAS_KEY;
const API_URL = 'https://api.api-ninjas.com/v2/quoteoftheday';

// Custom hook for fetching quote of the day
const useQuoteOfTheDay = () => {
  return useQuery({
    queryKey: ['quoteoftheday'],
    queryFn: async () => {
      if (!API_KEY) {
        throw new Error('API key is not configured. Please set VITE_API_NINJAS_KEY environment variable.');
      }
      
      const response = await axios.get(API_URL, {
        headers: {
          'X-Api-Key': API_KEY
        }
      });

      return response.data;
    },
    retry: 2
  });
};

const Quote = () => {
  const { data: quotes, isLoading, error, refetch } = useQuoteOfTheDay();

  return (
    <Box>
      <Paper
        elevation={0}
        sx={{
          background: 'linear-gradient(135deg, #0f3460 0%, #1a1a2e 100%)',
          color: 'white',
          p: 5,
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
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
          <FormatQuote sx={{ fontSize: 48, opacity: 0.8 }} />
          <Typography
            variant="h2"
            sx={{
              fontFamily: '"Playfair Display", serif',
              fontWeight: 700,
            }}
          >
            Quote of the Day
          </Typography>
        </Box>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 300,
            opacity: 0.9,
            maxWidth: '700px',
            lineHeight: 1.8,
          }}
        >
          Discover today's inspiring quote
        </Typography>
      </Paper>

      <Paper
        sx={{
          p: 4,
          borderRadius: '16px',
          border: '1px solid rgba(15, 52, 96, 0.1)',
          minHeight: '300px',
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography
            variant="h5"
            sx={{
              fontFamily: '"Playfair Display", serif',
              fontWeight: 600,
              color: '#1a1a2e',
            }}
          >
            Today's Quote
          </Typography>
          <Button
            variant="outlined"
            startIcon={<Refresh />}
            onClick={() => refetch()}
            disabled={isLoading}
            sx={{
              textTransform: 'none',
              borderColor: '#0f3460',
              color: '#0f3460',
              '&:hover': {
                borderColor: '#1a1a2e',
                backgroundColor: 'rgba(15, 52, 96, 0.05)',
              },
            }}
          >
            Refresh
          </Button>
        </Box>

        {isLoading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 8 }}>
            <CircularProgress sx={{ color: '#0f3460' }} />
          </Box>
        )}

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            Error fetching quote: {error.message}
          </Alert>
        )}

        {quotes && !isLoading && (
          <Box>
            {quotes.length === 0 ? (
              <Alert severity="warning">
                No quote available at the moment. Please try again later.
              </Alert>
            ) : (
              <Card
                sx={{
                  borderRadius: '12px',
                  border: '1px solid rgba(15, 52, 96, 0.1)',
                  transition: 'all 0.3s',
                  '&:hover': {
                    boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
                    transform: 'translateY(-4px)',
                  },
                }}
              >
                <CardContent sx={{ p: 4 }}>
                  <FormatQuote
                    sx={{
                      fontSize: 40,
                      color: '#e4b363',
                      opacity: 0.3,
                      mb: 2,
                    }}
                  />
                  <Typography
                    variant="h6"
                    sx={{
                      fontFamily: '"Playfair Display", serif',
                      fontStyle: 'italic',
                      mb: 3,
                      lineHeight: 1.8,
                      color: '#2d2d2d',
                    }}
                  >
                    "{quotes[0].quote}"
                  </Typography>
                  <Divider sx={{ my: 2 }} />
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 2 }}>
                    <Box>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          fontWeight: 600,
                          color: '#0f3460',
                          mb: 0.5,
                        }}
                      >
                        — {quotes[0].author}
                      </Typography>
                      {quotes[0].work && (
                        <Typography
                          variant="body2"
                          sx={{
                            fontStyle: 'italic',
                            color: '#6b6b6b',
                            fontSize: '13px',
                          }}
                        >
                          from "{quotes[0].work}"
                        </Typography>
                      )}
                    </Box>
                    <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
                      {quotes[0].categories && quotes[0].categories.map((cat, idx) => (
                        <Chip
                          key={idx}
                          label={cat}
                          size="small"
                          sx={{
                            textTransform: 'capitalize',
                            backgroundColor: 'rgba(22, 199, 154, 0.1)',
                            color: '#16c79a',
                            fontWeight: 500,
                          }}
                        />
                      ))}
                    </Stack>
                  </Box>
                </CardContent>
              </Card>
            )}
          </Box>
        )}
      </Paper>
    </Box>
  );
};

export default Quote;