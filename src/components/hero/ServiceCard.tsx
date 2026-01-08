'use client';

import React from 'react';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

interface ServiceCardProps {
    icon: React.ReactNode;
    title: string;
    subtitle: string;
    active?: boolean;
    onClick?: () => void;
}

const ServiceCard = ({ 
    icon, 
    title, 
    subtitle, 
    active = false, 
    onClick 
}: ServiceCardProps) => (
  <Paper 
    elevation={0}
    onClick={onClick}
    sx={{ 
        backgroundColor: active ? '#002f32' : '#527c82', 
        color: 'white',
        p: 2,
        minWidth: '200px',
        width: '200px',
        textAlign: 'center',
        borderRadius: 2,
        cursor: 'pointer',
        borderBottom: active ? '4px solid #81c784' : '4px solid transparent', 
        transition: 'all 0.2s',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: active ? '0px 4px 20px rgba(0,0,0,0.2)' : 'none',
        '&:hover': {
            transform: 'translateY(-2px)',
            backgroundColor: active ? '#002f32' : '#5e8c93',
        }
    }}
  >
    <Box sx={{ mb: 1.5, opacity: active ? 1 : 0.9, height: 60, display: 'flex', alignItems: 'center' }}>
        {icon}
    </Box>
    <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 700, mb: 0.5, lineHeight: 1.2 }}>
        {title}
    </Typography>
    <Typography variant="caption" sx={{ fontSize: '0.7rem', opacity: 0.8, lineHeight: 1.2, display: 'block' }}>
        {subtitle}
    </Typography>
  </Paper>
);

export default ServiceCard;
