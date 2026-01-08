'use client';

import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import PackageCard from './health-packages/PackageCard';

export default function HealthPackages() {
  return (
    <Box sx={{ py: 8, backgroundColor: '#fff' }}>
        <Container maxWidth="lg">

            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' }, mb: 4, gap: 2 }}>
                <Box>
                    <Typography variant="h4" component="h2" sx={{ color: '#003c40', fontWeight: 800, mb: 1 }}>
                        Top Booked Health Checkup Packages
                    </Typography>
                    <Typography variant="subtitle1" sx={{ color: '#4a5568' }}>
                         Chosen by Doctors, Trusted by Patients
                    </Typography>
                </Box>
                <Button 
                    variant="outlined" 
                    endIcon={<ArrowForwardIcon />}
                    sx={{ 
                        color: '#004d40', 
                        borderColor: '#004d40', 
                        borderRadius: 2, 
                        textTransform: 'none', 
                        fontWeight: 600,
                        px: 3
                    }}
                >
                    View All
                </Button>
            </Box>


            <Box sx={{ 
                display: 'flex', 
                gap: 3, 
                pb: 2,
                overflowX: 'auto',
                '&::-webkit-scrollbar': { display: 'none' },
                msOverflowStyle: 'none',
                scrollbarWidth: 'none',
                px: 1
            }}>
                <PackageCard />
                <PackageCard />
                <PackageCard />
                <PackageCard />
                <PackageCard />
            </Box>
        </Container>
    </Box>
  );
}
