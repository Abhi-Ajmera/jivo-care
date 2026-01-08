'use client';

import React from 'react';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

interface FeatureCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
}

const FeatureCard = ({ icon, title, description }: FeatureCardProps) => (
    <Paper
        elevation={0}
        sx={{
            p: 2.5,
            borderRadius: 3,
            minWidth: 160,
            display: 'flex',
            flexDirection: 'column',
            gap: 0.5,
            transition: 'transform 0.2s',
            boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
            '&:hover': {
                transform: 'translateY(-5px)',
                boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
            }
        }}
    >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.5 }}>
            <Box sx={{ color: '#005555', display: 'flex' }}>
                {icon}
            </Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, color: '#004d40', fontSize: '1rem', lineHeight: 1.2 }}>
                {title}
            </Typography>
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8rem', lineHeight: 1.4 }}>
            {description}
        </Typography>
    </Paper>
);

export default FeatureCard;
