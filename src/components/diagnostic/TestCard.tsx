'use client';

import React from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';

interface TestCardProps {
    title: string;
    image: string;
}

const TestCard = ({ title, image }: TestCardProps) => (
    <Box sx={{ textAlign: 'center' }}>
        <Paper
            elevation={0}
            sx={{
                width: 140,
                height: 140,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 2,
                backgroundColor: 'rgba(224, 242, 241, 0.5)', 
                border: '1px solid #b2dfdb',
                cursor: 'pointer',
                mb: 2,
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                    backgroundColor: 'rgba(224, 242, 241, 0.8)',
                }
            }}
        >

            <img src={image} alt={title} style={{ width: 60, height: 60, objectFit: 'contain' }} />
        </Paper>
        <Typography variant="body1" sx={{ fontWeight: 600, color: '#003c40' }}>
            {title}
        </Typography>
    </Box>
);

export default TestCard;
