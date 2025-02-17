// src/ProfilePage.jsx
import React, { useState, useEffect } from 'react';
import { Box, Grid, Card, CardMedia, Typography, Avatar, Paper, Button } from '@mui/material';
import { motion } from 'framer-motion';
import axios from 'axios';

const ProfilePage = ({ user, setUser }) => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get(`http://localhost:5173/api/posts?userId=${user._id || user.id}`);
        setPosts(res.data);
      } catch (error) {
        console.error('Error fetching posts:', error);
      }
    };
    fetchPosts();
  }, [user]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    window.location.href = '/';
  };

  if (!user) {
    return <Typography variant="h4" align="center" sx={{ mt: 4 }}>Please log in.</Typography>;
  }

  return (
    <Box sx={{ p: 4 }}>
      <Paper sx={{ p: 2, mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Avatar src={user.avatar} sx={{ width: 100, height: 100, mr: 2 }} />
          <Box>
            <Typography variant="h5">{user.name}</Typography>
            <Typography variant="body1">{user.email}</Typography>
          </Box>
          <Button variant="contained" onClick={handleLogout} sx={{ ml: 'auto' }}>
            Logout
          </Button>
        </Box>
      </Paper>
      <Typography variant="h6" gutterBottom>My Posts</Typography>
      <Grid container spacing={2}>
        {posts.length > 0 ? (
          posts.map((post) => (
            <Grid item key={post._id || post.id} xs={12} sm={6} md={4}>
              <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }}>
                <Card sx={{ borderRadius: 2 }}>
                  <CardMedia
                    component="img"
                    image={post.img}
                    alt={post.title}
                    sx={{ height: 300, objectFit: 'cover' }}
                  />
                  <Typography variant="body1" align="center" sx={{ p: 1 }}>
                    {post.title}
                  </Typography>
                </Card>
              </motion.div>
            </Grid>
          ))
        ) : (
          <Typography variant="body1" align="center" sx={{ width: '100%' }}>
            No posts available.
          </Typography>
        )}
      </Grid>
    </Box>
  );
};

export default ProfilePage;
