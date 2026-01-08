'use client';

import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

interface FeatureItemProps {
    icon: React.ReactElement;
    text: string;
}

const FeatureItem = ({ icon, text }: FeatureItemProps) => (
    <Box sx={{ display: 'flex', alignItems: 'center', color: 'white', gap: 2 }}>
        <Box sx={{ 
            p: 1.5, 
            backgroundColor: '#a5d6a7', 
            borderRadius: 2,
            color: '#003c40', 
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minWidth: '48px', 
            height: '48px'
        }}>
            {React.cloneElement(icon as any, { sx: { fontSize: 24 } })}
        </Box>
        <Typography variant="body2" sx={{ fontWeight: 500, maxWidth: '200px', opacity: 0.9, lineHeight: 1.4 }}>
            {text}
        </Typography>
    </Box>
);

export default FeatureItem;
