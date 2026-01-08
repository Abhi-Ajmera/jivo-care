'use client';

import { useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import Container from '@mui/material/Container';
import MenuIcon from '@mui/icons-material/Menu';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Image from 'next/image';

interface NavbarProps {
    location: string;
    setLocation: (loc: string) => void;
}

export default function Navbar({ location, setLocation }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [locationAnchorEl, setLocationAnchorEl] = useState<null | HTMLElement>(null);

  const locations = ['Gurgaon, Haryana', 'Delhi, New Delhi', 'Noida, Uttar Pradesh'];

  const handleLocationClick = (event: React.MouseEvent<HTMLElement>) => {
    setLocationAnchorEl(event.currentTarget);
  };

  const handleLocationClose = (newLocation?: string) => {
    if (newLocation) {
        setLocation(newLocation);
    }
    setLocationAnchorEl(null);
  };

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const navItems = ['Offerings', 'Health Insurance', 'Wellness Calculators'];
  
  const menuData: { [key: string]: string[] } = {
      'Offerings': ['Lab Tests', 'Health Packages', 'Radiology', 'Covid Care'],
      'Health Insurance': ['Individual Plans', 'Family Floater', 'Critical Illness', 'Senior Citizen'],
      'Wellness Calculators': ['BMI Calculator', 'Calorie Tracker', 'Pregnancy Due Date', 'Vaccination Tracker']
  };

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };
  
  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, menu: string) => {
      setAnchorEl(event.currentTarget);
      setActiveMenu(menu);
  };
  
  const handleMenuClose = () => {
      setAnchorEl(null);
      setActiveMenu(null);
  };

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center' }}>
      <Box sx={{ py: 2, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>

         <img src="/logo.png" alt="JivoCare Logo" style={{ width: 40, height: 40 }} />
         <Typography variant="h6" sx={{ color: '#005555', fontWeight: 700, ml: 1 }}>JivoCare</Typography>
      </Box>
      <Divider />
      <List>
        {navItems.map((item) => (
          <ListItem key={item} disablePadding>
            <ListItemButton sx={{ textAlign: 'center' }}>
              <ListItemText primary={item} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <AppBar position="static" elevation={0} sx={{ backgroundColor: '#005555' }}>
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ minHeight: '64px' }}>
          

          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>


          <Box sx={{ display: 'flex', alignItems: 'center', mr: 4, flexGrow: { xs: 1, md: 0 } }}>
            <Box sx={{ mr: 1, display: 'flex', alignItems: 'center' }}>

                <img src="/logo.png" alt="JivoCare Logo" style={{ width: 40, height: 40 }} />
            </Box>
            <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
                <Typography
                variant="h6"
                noWrap
                component="a"
                href="/"
                sx={{
                    fontFamily: 'inherit',
                    fontWeight: 700,
                    color: 'inherit',
                    textDecoration: 'none',
                    lineHeight: 1,
                    letterSpacing: '-0.5px',
                    fontSize: '1.5rem'
                }}
                >
                JivoCare
                </Typography>
                <Typography variant="caption" display="block" sx={{ fontSize: '0.65rem', opacity: 0.9, lineHeight: 1 }}>
                  One Platform, Total Care
                </Typography>
            </Box>
          </Box>


           <Box 
               onClick={handleLocationClick}
               sx={{ 
               display: { xs: 'none', md: 'flex' }, 
               alignItems: 'center', 
               mr: 4,
               cursor: 'pointer' 
           }}>
              <Box sx={{ 
                  width: 36, 
                  height: 36, 
                  borderRadius: '50%', 
                  backgroundColor: '#003c40', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  mr: 1.5,
                  border: '1px solid rgba(255,255,255,0.1)'
              }}>
                <LocationOnOutlinedIcon sx={{ fontSize: 20, color: 'white' }} />
              </Box>
              <Box>
                <Typography variant="caption" sx={{ opacity: 0.8, lineHeight: 1.2, display: 'block' }}>Select Location</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                     <Typography variant="body2" sx={{ fontWeight: 700, lineHeight: 1.2 }}>{location}</Typography>
                     <KeyboardArrowDownIcon fontSize="small" sx={{ ml: 0.5 }} />
                </Box>
              </Box>
           </Box>
           <Menu
                anchorEl={locationAnchorEl}
                open={Boolean(locationAnchorEl)}
                onClose={() => handleLocationClose()}
                sx={{ mt: 1 }}
            >
                {locations.map((loc) => (
                    <MenuItem key={loc} onClick={() => handleLocationClose(loc)} sx={{ minWidth: 200 }}>
                        {loc}
                    </MenuItem>
                ))}
            </Menu>


          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, justifyContent: 'flex-end', mr: 4 }}>
            {navItems.map((page) => (
              <Button
                key={page}
                endIcon={<KeyboardArrowDownIcon sx={{ fontSize: 16 }} />}
                onClick={(e) => handleMenuOpen(e, page)}
                sx={{ 
                    my: 2, 
                    color: 'white', 
                    display: 'flex', 
                    textTransform: 'none', 
                    mx: { md: 0.5, lg: 1.5 },
                    fontWeight: 500,
                    fontSize: { md: '0.8rem', lg: '0.95rem' },
                    whiteSpace: 'nowrap',
                    '&:hover': { backgroundColor: 'rgba(255,255,255,0.05)' }
                }}
              >
                {page}
              </Button>
            ))}
          </Box>
          

          <Menu
            id="menu-appbar"
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            MenuListProps={{
                'aria-labelledby': 'basic-button',
                 onMouseLeave: handleMenuClose
            }}
            sx={{
               '& .MuiPaper-root': {
                   borderRadius: 2,
                   marginTop: 1,
                   boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                   minWidth: 180
               } 
            }}
          >
              {activeMenu && menuData[activeMenu]?.map((item) => (
                  <MenuItem key={item} onClick={handleMenuClose} sx={{ fontSize: '0.9rem', py: 1 }}>{item}</MenuItem>
              ))}
          </Menu>


          <Box sx={{ flexGrow: 0, display: 'flex', alignItems: 'center' }}>
            <IconButton sx={{ color: 'white', mr: { xs: 1, md: 3 }, p: 1, border: '1px solid rgba(255,255,255,0.2)' }}>
                <ShoppingCartOutlinedIcon />
            </IconButton>
            <Button 
                variant="contained" 
                endIcon={<span style={{ fontSize: '1.1em', fontWeight: 300 }}>↗</span>}
                sx={{ 
                    backgroundColor: 'white', 
                    color: '#005555',
                    fontWeight: 700,
                    textTransform: 'none',
                    px: { xs: 2, md: 3 },
                    py: 1,
                    borderRadius: 2,
                    fontSize: { xs: '0.8rem', md: '0.875rem' },
                    '&:hover': { backgroundColor: '#f0f0f0' }
                }}
            >
                Sign Up
            </Button>
          </Box>
        </Toolbar>
      </Container>
      

      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 240 },
        }}
      >
        {drawer}
      </Drawer>
    </AppBar>
  );
}



