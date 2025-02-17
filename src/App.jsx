// src/App.jsx
import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import LoginPage from './LoginPage';
import ProfilePage from './ProfilePage';
import UploadPostPage from './UploadPostPage';
import ExplorePage from './ExplorePage';
import PublicProfilePage from './PublicProfilePage';
import ClippedDrawer from './ClippedDrawer';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#4CAF50' },
    secondary: { main: '#8BC34A' },
    background: { default: '#F0F8F0', paper: '#ffffff' },
    text: { primary: '#2E7D32' },
  },
  typography: { fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif' },
});

const App = () => {
  const [user, setUser] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [searchItem, setsearchItem] = useState('');

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  return (
    <ThemeProvider theme={theme}>
      <Routes>
        <Route
          path="/"
          element={!user ? <LoginPage setUser={setUser} /> : <Navigate to="/profile" />}
        />
        {/* Authenticated routes wrapped in ClippedDrawer */}
        <Route
          path="/*"
          element={
            user ? (
              <ClippedDrawer
                user={user}
                setUser={setUser}
                toggleDarkMode={toggleDarkMode}
                darkMode={darkMode}
                searchItem={searchItem}
                setsearchItem={setsearchItem}
              />
            ) : (
              <Navigate to="/" />
            )
          }
        />
        {/* Public profile for viewing others' posts */}
        <Route path="/profile/:userId" element={<PublicProfilePage />} />
      </Routes>
    </ThemeProvider>
  );
};

export default App;
