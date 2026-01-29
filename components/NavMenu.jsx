import { Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Divider, Box, Typography } from '@mui/material';
import { Home, Info, FormatQuote } from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';

const drawerWidth = 280;

const NavMenu = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { text: 'Home', icon: <Home />, path: '/' },
    { text: 'About', icon: <Info />, path: '/about' },
    { text: 'Quote of the day', icon: <FormatQuote />, path: '/quote' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <Drawer
      variant="permanent"
      anchor="right"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          background: 'linear-gradient(180deg, #f8f9fa 0%, #ffffff 100%)',
          borderLeft: '1px solid rgba(15, 52, 96, 0.1)',
          boxShadow: '-4px 0 20px rgba(0,0,0,0.05)',
        },
      }}
    >
      <Box sx={{ overflow: 'auto', mt: 8 }}>
        <Box sx={{ p: 3, textAlign: 'center' }}>
          <Typography 
            variant="h6" 
            sx={{ 
              fontFamily: '"Playfair Display", serif',
              color: '#1a1a2e',
              mb: 1,
              fontWeight: 600
            }}
          >
            Navigation
          </Typography>
        </Box>
        
        <Divider sx={{ mx: 2, mb: 2 }} />
        
        <List sx={{ px: 2 }}>
          {menuItems.map((item) => (
            <ListItem key={item.text} disablePadding sx={{ mb: 1 }}>
              <ListItemButton
                onClick={() => navigate(item.path)}
                sx={{
                  borderRadius: '12px',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  backgroundColor: isActive(item.path) 
                    ? 'rgba(15, 52, 96, 0.1)' 
                    : 'transparent',
                  border: isActive(item.path)
                    ? '2px solid #0f3460'
                    : '2px solid transparent',
                  '&:hover': {
                    backgroundColor: isActive(item.path)
                      ? 'rgba(15, 52, 96, 0.15)'
                      : 'rgba(15, 52, 96, 0.05)',
                    transform: 'translateX(-4px)',
                  },
                  py: 1.5,
                }}
              >
                <ListItemIcon 
                  sx={{ 
                    color: isActive(item.path) ? '#0f3460' : '#6b6b6b',
                    minWidth: 40,
                    transition: 'color 0.3s'
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText 
                  primary={item.text}
                  primaryTypographyProps={{
                    fontWeight: isActive(item.path) ? 600 : 400,
                    fontSize: '15px',
                    color: isActive(item.path) ? '#0f3460' : '#2d2d2d',
                    letterSpacing: '0.3px',
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>
    </Drawer>
  );
};

export default NavMenu;
