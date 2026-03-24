import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from '../contexts/AuthContext';
import { getUserAvatar } from '../utils/userUtils';
import { getImageUrl } from '../services/tmdbApi';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  TextField,
  InputAdornment,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemText,
  useMediaQuery,
  useTheme,
  Menu,
  MenuItem,
  Avatar,
  Divider,
  ListItemIcon,
  Badge,
  Card,
  CardMedia,
  Stack,
  Chip,
} from '@mui/material';
import {
  Search as SearchIcon,
  Menu as MenuIcon,
  Close as CloseIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  Person as PersonIcon,
  Favorite as FavoriteIcon,
  History as HistoryIcon,
  Help as HelpIcon,
  Notifications as NotificationsIcon,
  ManageAccounts as ManageAccountsIcon,
} from '@mui/icons-material';

function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [floating, setFloating] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuAnchor, setUserMenuAnchor] = useState(null);
  const [notificationAnchor, setNotificationAnchor] = useState(null);
  
  // Mock notifications data - newly added shows/movies
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'Stranger Things Season 5',
      type: 'tv',
      mediaId: 66732,
      poster: '/49WJfeN0moxb9IPfGn8AIqMGskD.jpg',
      message: 'New season available now!',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      isRead: false,
    },
    {
      id: 2,
      title: 'The Batman',
      type: 'movie',
      mediaId: 414906,
      poster: '/74xTEgt7R36Fpooo50r9T25onhq.jpg',
      message: 'Now streaming on Netflix',
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
      isRead: false,
    },
    {
      id: 3,
      title: 'Wednesday',
      type: 'tv',
      mediaId: 119051,
      poster: '/9PFonBhy4cQy7Jz20NpMygczOkv.jpg',
      message: 'New episodes added',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
      isRead: true,
    },
    {
      id: 4,
      title: 'Avatar: The Way of Water',
      type: 'movie',
      mediaId: 76600,
      poster: '/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg',
      message: 'Added to your recommendations',
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      isRead: true,
    },
  ]);
  
  const unreadCount = notifications.filter(n => !n.isRead).length;
    
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setFloating(true);
      } else {
        setFloating(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setShowSearch(false);
    }
  };

  const toggleSearch = () => {
    setShowSearch(!showSearch);
  };

  const isActive = (path) => location.pathname === path;

  const handleUserMenuOpen = (event) => {
    setUserMenuAnchor(event.currentTarget);
  };

  const handleUserMenuClose = () => {
    setUserMenuAnchor(null);
  };

  const handleProfileClick = () => {
    handleUserMenuClose();
    navigate('/profile');
  };

  const handleFavoritesClick = () => {
    handleUserMenuClose();
    navigate('/watchlist');
  };

  const handleHistoryClick = () => {
    handleUserMenuClose();
    navigate('/history');
  };

  const handleSettingsClick = () => {
    handleUserMenuClose();
    navigate('/settings');
  };

  const handleLogout = () => {
    handleUserMenuClose();
    logout();
    navigate('/login');
  };

  const handleNotificationOpen = (event) => {
    setNotificationAnchor(event.currentTarget);
  };

  const handleNotificationClose = () => {
    setNotificationAnchor(null);
  };

  const handleNotificationClick = (notification) => {
    // Mark as read
    setNotifications(prev => 
      prev.map(n => n.id === notification.id ? { ...n, isRead: true } : n)
    );
    
    // Navigate to details page
    navigate(`/${notification.type}/${notification.mediaId}`);
    handleNotificationClose();
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const getTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days > 0) {
      return `${days} day${days > 1 ? 's' : ''} ago`;
    } else if (hours > 0) {
      return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    } else {
      return 'Just now';
    }
  };


  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Browse', path: '/browse' },
  ];

  return (
    <>
      <AppBar 
        position="fixed" 
        elevation={floating ? 4 : 0}
        sx={{
          backgroundColor: floating ? 'rgba(20, 20, 20, 0.95)' : 'rgba(20, 20, 20, 0.8)',
          backdropFilter: 'blur(10px)',
          transition: 'all 0.3s ease-in-out',
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          {/* Logo */}
          <Box component={Link} to="/" sx={{ textDecoration: 'none' }}>
            <Typography
              variant="h5"
              component="div"
              sx={{
                color: 'primary.main',
                fontWeight: 'bold',
                fontSize: { xs: '1.5rem', md: '2rem' },
              }}
            >
              NETFLIX
            </Typography>
          </Box>

          {/* Desktop Navigation */}
          {!isMobile && (
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              {navItems.map((item) => (
                <Button
                  key={item.path}
                  component={Link}
                  to={item.path}
                  sx={{
                    color: isActive(item.path) ? 'primary.main' : 'text.primary',
                    fontWeight: isActive(item.path) ? 600 : 400,
                    '&:hover': {
                      color: 'primary.main',
                    },
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Box>
          )}

          {/* Search and Actions */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {/* Search */}
            {showSearch ? (
              <Box component="form" onSubmit={handleSearch} sx={{ display: 'flex', alignItems: 'center' }}>
                <TextField
                  size="small"
                  placeholder="Search movies, TV shows..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                  sx={{
                    width: { xs: 200, sm: 300 },
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: 'background.paper',
                    },
                  }}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          size="small"
                          onClick={() => setShowSearch(false)}
                          edge="end"
                        >
                          <CloseIcon />
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
              </Box>
            ) : (
              <IconButton
                onClick={toggleSearch}
                color="inherit"
                aria-label="search"
              >
                <SearchIcon />
              </IconButton>
            )}

            {/* Mobile Menu Button */}
            {isMobile && (
              <IconButton
                color="inherit"
                aria-label="menu"
                onClick={() => setMobileMenuOpen(true)}
              >
                <MenuIcon />
              </IconButton>
            )}

            {/* Notifications */}
            <IconButton 
              color="inherit" 
              aria-label="notifications"
              onClick={handleNotificationOpen}
            >
              <Badge badgeContent={unreadCount} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>

            {/* User Avatar */}
            <IconButton 
              color="inherit" 
              aria-label="account"
              onClick={handleUserMenuOpen}
              sx={{ ml: 1 }}
            >
              <Avatar 
                sx={{ 
                  width: 32, 
                  height: 32, 
                  backgroundColor: 'primary.main',
                  fontSize: '0.875rem',
                  fontWeight: 'bold'
                }}
              >
                {getUserAvatar(user)}
              </Avatar>
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* User Menu Dropdown */}
      <Menu
        anchorEl={userMenuAnchor}
        open={Boolean(userMenuAnchor)}
        onClose={handleUserMenuClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        sx={{
          '& .MuiPaper-root': {
            backgroundColor: 'rgba(42, 42, 42, 0.95)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            minWidth: 250,
            mt: 1,
          },
        }}
      >
        {/* User Profile Section */}
        <Box sx={{ px: 2, py: 1.5, borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Avatar 
              sx={{ 
                width: 40, 
                height: 40, 
                backgroundColor: 'primary.main',
                fontWeight: 'bold'
              }}
            >
                   {getUserAvatar(user)}
            </Avatar>
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                {user?.name || 'User'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {user?.email || 'user@email.com'}
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Profile Management */}
        <MenuItem onClick={handleProfileClick}>
          <ListItemIcon>
            <PersonIcon sx={{ color: 'text.secondary' }} />
          </ListItemIcon>
          My Profile
        </MenuItem>

        <MenuItem onClick={() => {handleUserMenuClose(); navigate('/manage-profiles');}}>
          <ListItemIcon>
            <ManageAccountsIcon sx={{ color: 'text.secondary' }} />
          </ListItemIcon>
          Manage Profiles
        </MenuItem>

        <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)' }} />

        {/* Content & Features */}
        <MenuItem onClick={handleFavoritesClick}>
          <ListItemIcon>
            <FavoriteIcon sx={{ color: 'text.secondary' }} />
          </ListItemIcon>
          My Watchlist
        </MenuItem>

        <MenuItem onClick={handleHistoryClick}>
          <ListItemIcon>
            <HistoryIcon sx={{ color: 'text.secondary' }} />
          </ListItemIcon>
          Watch History
        </MenuItem>

        <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)' }} />

        {/* Settings & Preferences */}
        <MenuItem onClick={handleSettingsClick}>
          <ListItemIcon>
            <SettingsIcon sx={{ color: 'text.secondary' }} />
          </ListItemIcon>
          Account Settings
        </MenuItem>

        <MenuItem onClick={() => {handleUserMenuClose(); navigate('/help');}}>
          <ListItemIcon>
            <HelpIcon sx={{ color: 'text.secondary' }} />
          </ListItemIcon>
          Help Center
        </MenuItem>

        <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)' }} />

        {/* Logout */}
        <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
          <ListItemIcon>
            <LogoutIcon sx={{ color: 'error.main' }} />
          </ListItemIcon>
          Sign Out
        </MenuItem>
      </Menu>

      {/* Notifications Menu */}
      <Menu
        anchorEl={notificationAnchor}
        open={Boolean(notificationAnchor)}
        onClose={handleNotificationClose}
        PaperProps={{
          sx: {
            width: 400,
            maxHeight: 500,
            backgroundColor: 'background.paper',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            mt: 1,
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        {/* Header */}
        <Box sx={{ p: 2, borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Notifications
            </Typography>
            {unreadCount > 0 && (
              <Button
                size="small"
                onClick={markAllAsRead}
                sx={{ color: 'primary.main', textTransform: 'none' }}
              >
                Mark all as read
              </Button>
            )}
          </Box>
        </Box>

        {/* Notifications List */}
        <Box sx={{ maxHeight: 400, overflowY: 'auto' }}>
          {notifications.length === 0 ? (
            <Box sx={{ p: 3, textAlign: 'center' }}>
              <Typography color="text.secondary">
                No notifications yet
              </Typography>
            </Box>
          ) : (
            notifications.map((notification) => (
              <MenuItem
                key={notification.id}
                onClick={() => handleNotificationClick(notification)}
                sx={{
                  p: 0,
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  },
                }}
              >
                <Card
                  sx={{
                    width: '100%',
                    backgroundColor: 'transparent',
                    boxShadow: 'none',
                    border: 'none',
                  }}
                >
                  <Box sx={{ display: 'flex', p: 2 }}>
                    {/* Poster Image */}
                    <CardMedia
                      component="img"
                      sx={{
                        width: 60,
                        height: 90,
                        objectFit: 'cover',
                        borderRadius: 1,
                        mr: 2,
                      }}
                      image={getImageUrl(notification.poster, 'w200')}
                      alt={notification.title}
                    />
                    
                    {/* Content */}
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 1 }}>
                        <Typography
                          variant="subtitle2"
                          sx={{
                            fontWeight: 600,
                            flex: 1,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {notification.title}
                        </Typography>
                        {!notification.isRead && (
                          <Box
                            sx={{
                              width: 8,
                              height: 8,
                              borderRadius: '50%',
                              backgroundColor: 'primary.main',
                              ml: 1,
                              mt: 0.5,
                            }}
                          />
                        )}
                      </Box>
                      
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mb: 1 }}
                      >
                        {notification.message}
                      </Typography>
                      
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Chip
                          label={notification.type === 'movie' ? 'Movie' : 'TV Show'}
                          size="small"
                          variant="outlined"
                          sx={{ fontSize: '0.7rem', height: 20 }}
                        />
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ fontSize: '0.7rem' }}
                        >
                          {getTimeAgo(notification.timestamp)}
                        </Typography>
                      </Stack>
                    </Box>
                  </Box>
                </Card>
              </MenuItem>
            ))
          )}
        </Box>

        {/* Footer */}
        {notifications.length > 0 && (
          <Box sx={{ p: 2, borderTop: '1px solid rgba(255, 255, 255, 0.1)', textAlign: 'center' }}>
            <Button
              size="small"
              onClick={handleNotificationClose}
              sx={{ color: 'text.secondary', textTransform: 'none' }}
            >
              Close
            </Button>
          </Box>
        )}
      </Menu>

      {/* Mobile Menu Drawer */}
      <Drawer
        anchor="right"
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        sx={{
          '& .MuiDrawer-paper': {
            backgroundColor: 'background.default',
            width: 250,
          },
        }}
      >
        <Box sx={{ p: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h6">Menu</Typography>
            <IconButton onClick={() => setMobileMenuOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>
          <List>
            {navItems.map((item) => (
              <ListItem
                key={item.path}
                component={Link}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                sx={{
                  textDecoration: 'none',
                  color: isActive(item.path) ? 'primary.main' : 'text.primary',
                  '&:hover': {
                    backgroundColor: 'action.hover',
                  },
                }}
              >
                <ListItemText primary={item.label} />
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
}

export default Header;
