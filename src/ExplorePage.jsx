// src/ExplorePage.jsx
import React, { useState, useEffect } from 'react';
import { Box, Grid, Card, CardMedia, Typography, Button } from '@mui/material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const ExplorePage = () => {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedPosts = JSON.parse(localStorage.getItem('posts')) || [];
    setPosts(storedPosts);
  }, []);

  // Example: insert a video card among posts
  const videoCard = {
    id: 'video-1',
    video: 'https://www.w3schools.com/html/mov_bbb.mp4',
    title: 'Wildlife in Action',
    userId: 'video@example.com', // dummy user id for the video card
  };

  const combinedPosts = [...posts];
  combinedPosts.splice(2, 0, videoCard);

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom align="center">
        Explore Posts from the Wild
      </Typography>
      <Grid container spacing={2}>
        {combinedPosts.map((item) => (
          <Grid item key={item.id} xs={12} sm={6} md={4}>
            <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }}>
              <Card sx={{ borderRadius: 2 }}>
                {item.video ? (
                  <CardMedia
                    component="video"
                    controls
                    image={item.video}
                    title={item.title}
                    sx={{ height: 300, objectFit: 'cover' }}
                  />
                ) : (
                  <CardMedia
                    component="img"
                    image={item.img}
                    alt={item.title}
                    sx={{ height: 300, objectFit: 'cover' }}
                  />
                )}
                <Box sx={{ p: 1, textAlign: 'center' }}>
                  <Typography variant="body1">{item.title}</Typography>
                  <Button
                    variant="text"
                    onClick={() => navigate(`/profile/${item.userId}`)}
                  >
                    View Profile
                  </Button>
                </Box>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ExplorePage;
