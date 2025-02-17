import React, { useEffect, useRef } from 'react';
import { Box, Typography, Grid, Paper } from '@mui/material';
import 'animate.css';

const articles = [
  {
    id: 1,
    title: 'Protecting the Coral Reefs',
    image: 'https://images.pexels.com/photos/158607/corals-reef-ocean-sea-158607.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    description: 'Learn how marine conservation efforts are helping to restore coral reefs.',
    content: 'Coral reefs are among the most diverse ecosystems on earth. Efforts include reducing pollution, sustainable fishing, and creating marine reserves to ensure their survival.'
  },
  {
    id: 2,
    title: 'Forest Conservation Initiatives',
    image: 'https://images.pexels.com/photos/235986/pexels-photo-235986.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    description: 'Discover projects aimed at protecting and reforesting our forests.',
    content: 'Forests play a crucial role in maintaining biodiversity and regulating the climate. Many organizations are investing in reforestation and sustainable forest management.'
  },
  {
    id: 3,
    title: 'Saving Endangered Species',
    image: 'https://images.pexels.com/photos/145939/pexels-photo-145939.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    description: 'Explore how conservationists are protecting animals on the brink of extinction.',
    content: 'Endangered species face threats from habitat loss and poaching. Conservation programs and wildlife sanctuaries help safeguard these precious animals.'
  }
];

const ConservationPage = () => {
  // Create a ref array to attach to each article element
  const elementRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Add animate.css classes when the element is in view
            entry.target.classList.add('animate__animated', 'animate__fadeInUp');
            // Optionally, unobserve the element after animation is triggered
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    elementRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => {
      elementRefs.current.forEach((el) => {
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  return (
    <Box sx={{ p: 4, backgroundColor: 'background.default' }}>
      <Typography variant="h3" align="center" gutterBottom>
        Conservation Corner
      </Typography>

      {/* Articles Section */}
      <Grid container spacing={4}>
        {articles.map((article, index) => (
          <Grid item key={article.id} xs={12} md={4}>
            <Paper
              sx={{ p: 2, height: '100%', overflow: 'hidden' }}
              ref={(el) => (elementRefs.current[index] = el)}
            >
              <img
                src={article.image}
                alt={article.title}
                style={{
                  width: '100%',
                  borderRadius: '8px',
                  maxHeight: '200px',
                  objectFit: 'cover'
                }}
              />
              <Typography variant="h6" sx={{ mt: 2 }}>
                {article.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                {article.description}
              </Typography>
              <Typography variant="body2" sx={{ mt: 1 }}>
                {article.content}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {/* Video Section */}
      <Box
        sx={{ mt: 8 }}
        ref={(el) => {
          // Use the next available index in the ref array
          elementRefs.current[articles.length] = el;
        }}
      >
        <Typography variant="h4" align="center" gutterBottom>
          Watch: Wildlife Conservation in Action
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
          <video
            controls
            style={{
              width: '100%',
              maxWidth: '800px',
              borderRadius: '8px'
            }}
          >
            <source
              src="https://www.w3schools.com/html/mov_bbb.mp4"
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>
        </Box>
      </Box>
    </Box>
  );
};

export default ConservationPage;
