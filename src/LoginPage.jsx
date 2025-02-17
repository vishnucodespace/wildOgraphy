// src/LoginPage.jsx
import React, { useState } from 'react';
import axios from 'axios';
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Tabs,
  Tab,
} from '@mui/material';
import { motion } from 'framer-motion';
import 'animate.css';

const LoginPage = ({ setUser }) => {
  const [tabIndex, setTabIndex] = useState(0);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [signUpName, setSignUpName] = useState('');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');

  const handleTabChange = (event, newValue) => {
    setTabIndex(newValue);
  };

  // Function to log in the user using backend API
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5173/api/users/login', {
        email: loginEmail,
        password: loginPassword,
      });
      const user = res.data;
      localStorage.setItem('user', JSON.stringify(user));
      setUser(user);
    } catch (error) {
      console.error('Login error:', error.response?.data || error.message);
      alert('Login failed: ' + (error.response?.data?.error || error.message));
    }
  };

  // Function to sign up a new user using backend API
  const handleSignUp = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5173/api/users/signup', {
        email: signUpEmail,
        name: signUpName,
        password: signUpPassword,
        avatar:
          'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
      });
      const user = res.data;
      localStorage.setItem('user', JSON.stringify(user));
      setUser(user);
    } catch (error) {
      console.error('Sign up error:', error.response?.data || error.message);
      alert('Sign up failed: ' + (error.response?.data?.error || error.message));
    }
  };

  const loginForm = (
    <Box component="form" noValidate sx={{ mt: 2 }} onSubmit={handleLogin}>
      <TextField
        label="Email"
        fullWidth
        margin="normal"
        variant="outlined"
        required
        value={loginEmail}
        onChange={(e) => setLoginEmail(e.target.value)}
      />
      <TextField
        label="Password"
        type="password"
        fullWidth
        margin="normal"
        variant="outlined"
        required
        value={loginPassword}
        onChange={(e) => setLoginPassword(e.target.value)}
      />
      <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
        Login
      </Button>
    </Box>
  );

  const signUpForm = (
    <Box component="form" noValidate sx={{ mt: 2 }} onSubmit={handleSignUp}>
      <TextField
        label="Name"
        fullWidth
        margin="normal"
        variant="outlined"
        required
        value={signUpName}
        onChange={(e) => setSignUpName(e.target.value)}
      />
      <TextField
        label="Email"
        fullWidth
        margin="normal"
        variant="outlined"
        required
        value={signUpEmail}
        onChange={(e) => setSignUpEmail(e.target.value)}
      />
      <TextField
        label="Password"
        type="password"
        fullWidth
        margin="normal"
        variant="outlined"
        required
        value={signUpPassword}
        onChange={(e) => setSignUpPassword(e.target.value)}
      />
      <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
        Sign Up
      </Button>
    </Box>
  );

  return (
    <Box sx={{ position: 'relative', minHeight: '100vh', overflowX: 'hidden' }}>
      {/* Background Wildlife Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: -3,
        }}
      >
        <source src="https://www.w3schools.com/howto/rain.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      {/* Dark Overlay */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.6)',
          zIndex: -2,
        }}
      />

      {/* Animated Login/Sign Up Card */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
          px: 2,
          position: 'relative',
          zIndex: 1,
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="animate__animated animate__fadeIn"
        >
          <Paper elevation={12} sx={{ p: 4, maxWidth: 400, borderRadius: 2 }}>
            <Typography variant="h4" align="center" sx={{ mb: 2 }}>
              Welcome to WildO'Graphy
            </Typography>
            <Tabs value={tabIndex} onChange={handleTabChange} centered>
              <Tab label="Login" />
              <Tab label="Sign Up" />
            </Tabs>
            {tabIndex === 0 ? loginForm : signUpForm}
            <Typography variant="body2" align="center" sx={{ mt: 2 }}>
              Discover breathtaking wildlife moments, share your experiences, and connect with nature enthusiasts.
            </Typography>
          </Paper>
        </motion.div>
      </Box>

      {/* Additional Animated Content */}
      <Box sx={{ pt: 8, backgroundColor: '#f5f5f5' }}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="animate__animated animate__fadeInUp"
        >
          <Typography variant="h3" align="center" gutterBottom>
            Explore the Wild Sanctuary
          </Typography>
          <Typography variant="body1" align="center" mb={4}>
            Watch stunning videos and read captivating articles about wildlife conservation and adventures.
          </Typography>
        </motion.div>
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
          <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }}>
            <Box
              component="video"
              controls
              autoPlay
              muted
              loop
              sx={{
                width: '100%',
                maxWidth: '800px',
                borderRadius: '8px',
                boxShadow: 3,
              }}
            >
              <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </Box>
          </motion.div>
        </Box>
      </Box>

      {/* Footer */}
      <Box
        sx={{
          backgroundColor: '#333',
          color: '#fff',
          py: 4,
          textAlign: 'center',
        }}
      >
        <Typography variant="body2">
          &copy; {new Date().getFullYear()} WildO'Graphy. All rights reserved.
        </Typography>
        <Typography variant="body2">
          Follow us on{' '}
          <a href="#" style={{ color: '#646cff', textDecoration: 'none' }}>
            Social Media
          </a>
        </Typography>
      </Box>
    </Box>
  );
};

export default LoginPage;
