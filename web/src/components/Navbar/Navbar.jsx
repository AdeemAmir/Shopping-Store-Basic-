import * as React from 'react';
import PropTypes from 'prop-types';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import MenuIcon from '@mui/icons-material/Menu';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Badge from '@mui/material/Badge';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

// Import the getCartCount function directly from cart.js
import { getCartCount } from '../../context/cart'; 
import { useSearchParams } from 'react-router-dom';

const drawerWidth = 240;

// Updated navItems with all categories
const navItems = ['electronics', 'jewelery', "men's clothing", "women's clothing", 'all'];

function Navbar(props) {
  // Correct usage of useSearchParams hook
  const [searchParams, setSearchParams] = useSearchParams();

  const { window } = props;
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [cartCount, setCartCount] = React.useState(getCartCount()); // Initialize cart count from localStorage

  // Refresh cart count every time the component is rendered or the localStorage cart changes
  React.useEffect(() => {
    const interval = setInterval(() => {
      setCartCount(getCartCount());  // Update cart count
    }, 1000); // Adjust this interval if needed

    return () => clearInterval(interval); // Cleanup the interval on unmount
  }, []);

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  const handleNavClick = (category) => {
    // Set the category as a search parameter
    setSearchParams({
      category,  // This dynamically sets the category in the search params
    });
  };

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center' }}>
      <Typography variant="h6" sx={{ my: 2 }}>
        MUI
      </Typography>
      <Divider />
      <List>
        {navItems.map((item) => (
          <ListItem key={item} disablePadding>
            <ListItemButton sx={{ textAlign: 'center' }} onClick={() => handleNavClick(item)}>
              <ListItemText primary={item.charAt(0).toUpperCase() + item.slice(1)} /> {/* Capitalize first letter */}
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  const container = window !== undefined ? () => window().document.body : undefined;

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar component="nav">
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography
            variant="h6"
            component="div"
            sx={{ flexGrow: 1, display: { xs: 'none', sm: 'block' } }}
          >
            APPSTORE
          </Typography>
          <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
            {navItems.map((item) => (
              <Button 
                onClick={() => handleNavClick(item)} 
                key={item} 
                sx={{ color: '#fff' }}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)} {/* Capitalize first letter */}
              </Button>
            ))}
          </Box>
          <Badge badgeContent={cartCount} color="primary">
            <ShoppingCartIcon color="error" />
          </Badge>
        </Toolbar>
      </AppBar>
      <nav>
        <Drawer
          container={container}
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile.
          }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>
      </nav>
      <Box component="main" sx={{ p: 3 }}>
        <Toolbar />
        <Typography>
          
        </Typography>
      </Box>
    </Box>
  );
}

Navbar.propTypes = {
  /**
   * Injected by the documentation to work in an iframe.
   * You won't need it on your project.
   */
  window: PropTypes.func,
};

export default Navbar;
