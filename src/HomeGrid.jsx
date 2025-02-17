import React from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Masonry from '@mui/lab/Masonry';
import { styled } from '@mui/material/styles';
import { wildData as itemData } from './wildData';

const Label = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? '#333' : '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(0.5),
  textAlign: 'center',
  color: theme.palette.text.secondary,
  borderBottomLeftRadius: 0,
  borderBottomRightRadius: 0,
}));

export default function HomeGrid({ searchItem }) {
  const wildlifePhotos = itemData.filter((item) =>
    item.title.toLowerCase().includes(searchItem.toLowerCase())
  );

  return (
    <Box sx={{ width: '100%', minHeight: 829 }}>
      <Masonry columns={{ xs: 1, sm: 2, md: 3 }} spacing={1}>
        {wildlifePhotos.map((item) => (
          <div key={item.id}>
            <img
              srcSet={`${item.img}&w=162&auto=format&dpr=2 2x`}
              src={`${item.img}&w=162&auto=format`}
              alt={item.title}
              loading="lazy"
              style={{
                borderBottomLeftRadius: 4,
                borderBottomRightRadius: 4,
                display: 'block',
                width: '100%',
              }}
            />
            <Label>{item.title}</Label>
          </div>
        ))}
      </Masonry>
    </Box>
  );
}
