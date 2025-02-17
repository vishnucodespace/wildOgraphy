// src/ClippedDrawer.jsx
import React from 'react';
import { Box, CssBaseline, Drawer, Toolbar, Divider, List, ListItem, ListItemButton, ListItemIcon, ListItemText, AppBar } from '@mui/material';
import { Routes, Route, Link } from 'react-router-dom';
import HomeIcon from '@mui/icons-material/Home';
import ExploreIcon from '@mui/icons-material/Explore';
import SearchIcon from '@mui/icons-material/Search';
import AddAPhotoIcon from '@mui/icons-material/AddAPhoto';
import PersonIcon from '@mui/icons-material/Person';
import MailIcon from '@mui/icons-material/Mail';
import CategoryIcon from '@mui/icons-material/Category';
import NatureIcon from '@mui/icons-material/Nature';
import SettingsIcon from '@mui/icons-material/Settings';
import Appbar from './Appbar';
import HomeGrid from './HomeGrid';
import ExplorePage from './ExplorePage';
import ProfilePage from './ProfilePage';
import UploadPostPage from './UploadPostPage';
import SettingsPage from './SettingsPage';
import ConservationPage from './ConservationPage';
import SearchPage from './SearchPage';

const drawerWidth = 240;

const ClippedDrawer = ({ user, setUser, toggleDarkMode, darkMode, searchItem, setsearchItem }) => {
  return (
    <Box sx={{ display: 'flex', height: '100vh' }}>
      <CssBaseline />
      {/* AppBar */}
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Appbar
          searchItem={searchItem}
          setsearchItem={setsearchItem}
          toggleDarkMode={toggleDarkMode}
          darkMode={darkMode}
        />
      </AppBar>
      {/* Sidebar Navigation */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
            backgroundColor: darkMode ? '#333' : '#1a1a1a',
            color: 'white',
          },
        }}
      >
        <Toolbar />
        <Box sx={{ overflow: 'auto' }}>
          <List>
            {[
              { text: 'Home', icon: <HomeIcon />, path: 'home' },
              { text: 'Explore', icon: <ExploreIcon />, path: 'explore' },
              { text: 'Search', icon: <SearchIcon />, path: 'search' },
              { text: 'Upload', icon: <AddAPhotoIcon />, path: 'upload' },
              { text: 'Profile', icon: <PersonIcon />, path: 'profile' },
              { text: 'Messages', icon: <MailIcon />, path: 'messages' },
            ].map(({ text, icon, path }) => (
              <ListItem key={text} disablePadding>
                <ListItemButton
                  component={Link}
                  to={path}
                  sx={{
                    textDecoration: 'none',
                    color: 'inherit',
                    '&:hover': { backgroundColor: darkMode ? '#555' : '#333' },
                  }}
                >
                  <ListItemIcon sx={{ color: 'inherit' }}>{icon}</ListItemIcon>
                  <ListItemText primary={text} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
          <Divider sx={{ backgroundColor: darkMode ? '#555' : '#444' }} />
          <List>
            {[
              { text: 'Categories', icon: <CategoryIcon />, path: 'categories' },
              { text: 'Conservation', icon: <NatureIcon />, path: 'conservation' },
            ].map(({ text, icon, path }) => (
              <ListItem key={text} disablePadding>
                <ListItemButton
                  component={Link}
                  to={path}
                  sx={{
                    textDecoration: 'none',
                    color: 'inherit',
                    '&:hover': { backgroundColor: darkMode ? '#555' : '#333' },
                  }}
                >
                  <ListItemIcon sx={{ color: 'inherit' }}>{icon}</ListItemIcon>
                  <ListItemText primary={text} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
          <Divider sx={{ backgroundColor: darkMode ? '#555' : '#444' }} />
          <List>
            <ListItem disablePadding>
              <ListItemButton
                component={Link}
                to="settings"
                sx={{
                  textDecoration: 'none',
                  color: 'inherit',
                  '&:hover': { backgroundColor: darkMode ? '#555' : '#333' },
                }}
              >
                <ListItemIcon sx={{ color: 'inherit' }}><SettingsIcon /></ListItemIcon>
                <ListItemText primary="Settings" />
              </ListItemButton>
            </ListItem>
          </List>
        </Box>
      </Drawer>
      {/* Main Content */}
      <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8, overflow: 'auto' }}>
        <Routes>
          <Route path="home" element={<HomeGrid searchItem={searchItem} />} />
          <Route path="explore" element={<ExplorePage />} />
          <Route path="upload" element={<UploadPostPage />} />
          <Route path="profile" element={<ProfilePage user={user} setUser={setUser} />} />
          <Route path="messages" element={<div style={{ padding: '20px' }}><h2>Messages Page</h2></div>} />
          <Route path="conservation" element={<ConservationPage />} />
          <Route path="settings" element={<SettingsPage darkMode={darkMode} toggleDarkMode={toggleDarkMode} />} />
          <Route path="search" element={<SearchPage searchItem={searchItem} />} />
        </Routes>
      </Box>
    </Box>
  );
};

export default ClippedDrawer;
