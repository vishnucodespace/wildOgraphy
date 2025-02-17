// src/PublicProfilePage.jsx
import React, { useState, useEffect } from 'react';
import { Box, Grid, Card, CardMedia, Typography, Avatar, Paper } from '@mui/material';
import { motion } from 'framer-motion';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const PublicProfilePage = () => {
  const { userId } = useParams();
  const [posts, setPosts] = useState([]);
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`http://localhost:5173/api/posts?userId=${userId}`);
        setPosts(res.data);
        // If you had a dedicated user endpoint, you could fetch user details.
        // For now, we'll create dummy data:
        setUserData({
          id: userId,
          name: userId.split('@')[0],
          avatar:
            'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
        });
      } catch (error) {
        console.error('Error fetching public profile posts:', error);
      }
    };
    fetchData();
  }, [userId]);

  return (
    <Box sx={{ p: 4 }}>
      <Paper sx={{ p: 2, mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Avatar src={userData?.avatar} sx={{ width: 100, height: 100, mr: 2 }} />
          <Box>
            <Typography variant="h5">{userData?.name}</Typography>
            <Typography variant="body1">{userData?.id}</Typography>
          </Box>
        </Box>
      </Paper>
      <Typography variant="h6" gutterBottom>Posts by {userData?.name}</Typography>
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

export default PublicProfilePage;
