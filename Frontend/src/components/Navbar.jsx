import React, { useState, useEffect } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import HomeIcon from '@mui/icons-material/Home';
import WorkIcon from '@mui/icons-material/Work';
import ContactMailIcon from '@mui/icons-material/ContactMail';
import { useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { label: 'Home', path: '/', icon: <HomeIcon /> },
    { label: 'Add Job', path: '/create', icon: <WorkIcon /> },
    { label: 'Contact', path: 'https://maria-anthony-yokesh.netlify.app/', icon: <ContactMailIcon /> },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

const handleNavigation = (path) => {
  if (path.startsWith('http')) {
    // Open external link in a new tab
    window.open(path, '_blank', 'noopener,noreferrer');
  } else {
    // Internal route
    navigate(path);
  }
  setMobileOpen(false);
};

  const isActive = (path) => {
    return location.pathname === path;
  };

  const drawer = (
    <div className="mobile-drawer">
      <div className="drawer-header">
        <Typography variant="h6" className="drawer-title">
          Job Portal
        </Typography>
        <IconButton onClick={handleDrawerToggle} className="close-btn">
          <CloseIcon />
        </IconButton>
      </div>
      <List className="drawer-list">
        {navItems.map((item) => (
          <ListItem
            button
            key={item.label}
            onClick={() => handleNavigation(item.path)}
            className={`drawer-item ${isActive(item.path) ? 'active' : ''}`}
          >
            <span className="drawer-icon">{item.icon}</span>
            <ListItemText primary={item.label} />
          </ListItem>
        ))}
      </List>
    </div>
  );

  return (
    <>
      <AppBar 
        position="sticky" 
        className={`navbar ${scrolled ? 'scrolled' : ''}`}
        elevation={scrolled ? 4 : 0}
      >
        <Toolbar className="navbar-toolbar">
          <Typography 
            variant="h5" 
            component="div" 
            className="navbar-logo"
            onClick={() => handleNavigation('/')}
          >
            Job Portal
          </Typography>

          {isMobile ? (
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="end"
              onClick={handleDrawerToggle}
              className="menu-button"
            >
              <MenuIcon />
            </IconButton>
          ) : (
            <div className="nav-links">
              {navItems.map((item) => (
                <Button
                  key={item.label}
                  onClick={() => handleNavigation(item.path)}
                  className={`nav-link ${isActive(item.path) ? 'active' : ''}`}
                  startIcon={item.icon}
                >
                  {item.label}
                </Button>
              ))}
            </div>
          )}
        </Toolbar>
      </AppBar>

      <Drawer
        variant="temporary"
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        classes={{ paper: 'drawer-paper' }}
        ModalProps={{ keepMounted: true }}
      >
        {drawer}
      </Drawer>
    </>
  );
};

export default Navbar;