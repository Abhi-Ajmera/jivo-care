'use client';

import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import InputBase from '@mui/material/InputBase';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import SearchIcon from '@mui/icons-material/Search';
import LocalShippingIcon from '@mui/icons-material/LocalShipping'; 
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';

import ServiceCard from './hero/ServiceCard';
import FeatureItem from './hero/FeatureItem';

interface HeroSectionProps {
    location: string;
    setLocation: (loc: string) => void;
}

export default function HeroSection({ location, setLocation }: HeroSectionProps) {
  const [activeService, setActiveService] = useState('Lab Test');
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [searchText, setSearchText] = useState('');

  const services = [
    { title: 'Consult Specialist', subtitle: 'Connect with healthcare experts', icon: <img src="/consult-specialist.png" alt="Consult" style={{ width: 50, height: 50, objectFit: 'contain' }} />, defaultSearch: 'General Physician, Dermatologist' },
    { title: 'Lab Test', subtitle: 'Convenient home sample collection', icon: <img src="/lab-test.png" alt="Lab Test" style={{ width: 50, height: 50, objectFit: 'contain' }} />, defaultSearch: 'Diabetes Test, Full Body Checkup' },
    { title: 'Buy Medicines', subtitle: 'Fast and secure medicine delivery', icon: <img src="/buy-medicines.png" alt="Medicines" style={{ width: 50, height: 50, objectFit: 'contain' }} />, defaultSearch: 'Paracetamol, Vitamin C' },
    { title: 'Ambulance Services', subtitle: 'Reliable 24/7 emergency support', icon: <img src="/ambulance-services.png" alt="Ambulance" style={{ width: 50, height: 50, objectFit: 'contain' }} />, defaultSearch: 'Emergency Ambulance' },
    { title: 'Health Insurance', subtitle: 'Cost-effective health coverage', icon: <img src="/health-insurance.png" alt="Insurance" style={{ width: 50, height: 50, objectFit: 'contain' }} />, defaultSearch: 'Family Health Plan' },
  ];
  
  const locations = ['Gurgaon, Haryana', 'Delhi, New Delhi', 'Noida, Uttar Pradesh'];

  const handleLocationClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleLocationClose = (newLocation?: string) => {
    if (newLocation) {
        setLocation(newLocation);
    }
    setAnchorEl(null);
  };

  return (
    <Box sx={{ 
        backgroundColor: '#005555', 
        backgroundImage: 'radial-gradient(rgba(0, 0, 0, 0.2) 1px, transparent 1px)',
        backgroundSize: '12px 12px',
        minHeight: '600px', 
        pt: 12, 
        pb: 10, 
        position: 'relative',
        overflow: 'hidden' 
    }}>
       <Box sx={{ 
            position: 'absolute', 
            right: 0, 
            top: '28%', 
            zIndex: 10,
            display: { xs: 'none', md: 'block' },
            pointerEvents: 'none',
            maxWidth: '220px' 
        }}>
            <img src="/hand.png" alt="Hand pointing" style={{ width: '100%', height: 'auto', objectFit: 'contain' }} />
        </Box>
      
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 11 }}>

        <Stack 
            direction="row" 
            spacing={2} 
            justifyContent={{ xs: 'flex-start', md: 'center' }} 
            sx={{ 
                mb: 8, 
                overflowX: 'auto', 
                pb: 2, 
                '::-webkit-scrollbar': { display: 'none' }, 
                msOverflowStyle: 'none',  
                scrollbarWidth: 'none',
                width: '100%'
            }}
        >
            {services.map((service) => (
                <ServiceCard 
                    key={service.title}
                    icon={service.icon} 
                    title={service.title} 
                    subtitle={service.subtitle}
                    active={activeService === service.title}
                    onClick={() => setActiveService(service.title)}
                />
            ))}
        </Stack>


        <Box sx={{ maxWidth: '900px', mx: 'auto', mb: 4, px: { xs: 1, md: 0 }, position: 'relative' }}>
           

            <Paper elevation={6} sx={{ 
                p: 1, 
                display: 'flex', 
                flexDirection: { xs: 'column', md: 'row' }, 
                alignItems: 'center', 
                borderRadius: 3,
                backgroundColor: 'white',
                mb: 8, 
                position: 'relative',
                zIndex: 1
            }}>
                <Box sx={{ 
                    position: 'absolute', 
                    right: -25, 
                    top: -40, 
                    zIndex: 9,
                    display: { xs: 'none', md: 'block' },
                    pointerEvents: 'none'
                }}>
                     <img src="/header-search-design.png" alt="Click effect" style={{ width: 40, height: 40, objectFit: 'contain' }} />
                </Box>

                <Box 
                    onClick={handleLocationClick}
                    sx={{ 
                        p: 2, 
                        flex: '0 0 30%', 
                        borderRight: { xs: 'none', md: '1px solid #e0e0e0' }, 
                        borderBottom: { xs: '1px solid #e0e0e0', md: 'none' },
                        width: '100%',
                        cursor: 'pointer',
                        '&:hover': { backgroundColor: '#f9f9f9', borderRadius: '12px 0 0 12px' }
                    }}
                >
                    <Typography variant="caption" sx={{ color: '#757575', fontWeight: 500, display: 'block', mb: 0.5 }}>
                        Search Location
                    </Typography>
                    <InputBase
                        value={location}
                        fullWidth
                        readOnly
                        sx={{ 
                            fontWeight: 700, 
                            color: '#003c40', 
                            fontSize: '1rem',
                            '& input': { p: 0, cursor: 'pointer' }
                        }}
                    />
                </Box>
                
                <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={() => handleLocationClose()}
                    sx={{ mt: 1 }}
                >
                    {locations.map((loc) => (
                        <MenuItem key={loc} onClick={() => handleLocationClose(loc)} sx={{ minWidth: 200 }}>
                            {loc}
                        </MenuItem>
                    ))}
                </Menu>

                <Box sx={{ p: 2, flex: 1, display: 'flex', alignItems: 'center', width: '100%' }}>
                    <Box sx={{ width: '100%' }}>
                         <Typography variant="caption" sx={{ color: '#757575', fontWeight: 500, display: 'block', mb: 0.5 }}>
                             Find your Packages/ Tests/ Scans
                         </Typography>
                         <InputBase
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                            placeholder={activeService === 'Lab Test' ? "Diabetes Test, Full Body Checkup" : `Search for ${activeService}`}
                            fullWidth
                            sx={{ 
                                fontWeight: 700, 
                                color: '#003c40',
                                fontSize: '1.1rem',
                                '& input': { p: 0 }
                            }}
                        />
                    </Box>
                </Box>

                 <IconButton 
                    sx={{ 
                        backgroundColor: '#003c40', 
                        color: 'white', 
                        borderRadius: 2, 
                        width: { xs: '100%', md: 56 },
                        height: 56,
                        mr: { xs: 0, md: 1 },
                        '&:hover': { backgroundColor: '#002a2d' } 
                    }}
                >
                    <SearchIcon fontSize="medium" />
                </IconButton>
            </Paper>

            <Stack 
                direction={{ xs: 'column', md: 'row' }} 
                spacing={{ xs: 3, md: 6 }} 
                justifyContent="space-between"
                alignItems={{ xs: 'flex-start', md: 'center' }}
            >
                <FeatureItem icon={<LocalShippingIcon />} text="Free Sample Collection within 60 Mins" />
                <FeatureItem icon={<ArticleOutlinedIcon />} text="Smart Reports with Real-Time Updates" />
                <FeatureItem icon={<SupportAgentIcon />} text="Free Report Counselling" />
            </Stack>
        </Box>

      </Container>
    </Box>
  );
}
