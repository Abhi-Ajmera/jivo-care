'use client';

import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ScienceIcon from '@mui/icons-material/Science';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import TimerOutlinedIcon from '@mui/icons-material/TimerOutlined';
import AddIcon from '@mui/icons-material/Add';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';


const PACKAGE_DATA = {
  title: "Fit India Full Body Checkup With Vitamin Screening with Free Heart Test (HsCRP)",
  description: "Test included: Random Blood Sugar, Liver Function Test, Urine Routine & Microscopy Extended, Complete Blood Count... +88 more",
  price: 1050,
  originalPrice: 7600,
  features: [
    { icon: <TimerOutlinedIcon />, text: "Fasting Required", subtext: "12 Hours" },
    { icon: <ScienceIcon />, text: "Test includes", subtext: "93 Tests" },
    { icon: <DescriptionOutlinedIcon />, text: "Reports within", subtext: "24 Hours" },
  ]
};

export default function PackageCard() {
    const [memberCount, setMemberCount] = useState(1);
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = (count?: number) => {
        if (typeof count === 'number') {
            setMemberCount(count);
        }
        setAnchorEl(null);
    };

    return (
    <Paper 
        elevation={0}
        sx={{
            border: '1px solid #e0e0e0',
            borderRadius: 3,
            minWidth: { xs: 300, sm: 420 },
            maxWidth: { xs: 300, sm: 420 },
            width: { xs: 300, sm: 420 },
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: 'white',
            transition: 'all 0.3s ease',
            '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 12px 24px rgba(0,0,0,0.08)'
            }
        }}
    >

        <Box sx={{ p: 2.5, pb: 0, flex: 1 }}>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                <Chip 
                    label="For Male & Female" 
                    size="small" 
                    sx={{ 
                        bgcolor: '#e0f2f1', 
                        color: '#00695c', 
                        fontWeight: 700, 
                        fontSize: '0.7rem', 
                        height: 24,
                        borderRadius: 1
                    }} 
                />
                <Box sx={{ 
                    bgcolor: '#00796b', 
                    color: 'white', 
                    fontSize: '0.75rem', 
                    fontWeight: 600, 
                    px: 2, 
                    py: 0.5, 
                    borderRadius: '0 0 0 12px',
                    position: 'absolute',
                    top: 0,
                    right: 0
                }}>
                    Packages
                </Box>
            </Box>


            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#002f32', fontSize: '1.1rem', lineHeight: 1.3, pr: 2 }}>
                    {PACKAGE_DATA.title}
                </Typography>
                <Box sx={{ 
                    minWidth: 24, 
                    display: 'flex', 
                    justifyContent: 'flex-end' 
                }}>
                    <ArrowForwardIcon sx={{ color: '#002f32', cursor: 'pointer', fontSize: 20 }} />
                </Box>
            </Box>


            <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8rem', mb: 3, lineHeight: 1.5 }}>
                <Box component="span" sx={{ fontWeight: 700, color: '#002f32' }}>Test included: </Box>
                Random Blood Sugar, Liver Function Test, Urine Routine & Microscopy Extended, Complete Blood Count... 
                <Box component="span" sx={{ fontWeight: 700, textDecoration: 'underline', color: '#002f32', cursor: 'pointer' }}>+88 more</Box>
            </Typography>


            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                {PACKAGE_DATA.features.map((feature, index) => (
                    <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Box sx={{ 
                            width: 32, height: 32, borderRadius: '50%', bgcolor: '#7cb342', color: 'white', 
                            display: 'flex', justifyContent: 'center', alignItems: 'center', flexShrink: 0
                        }}>
                            {React.cloneElement(feature.icon as any, { sx: { fontSize: 18 } })}
                        </Box>
                        <Box>
                            <Typography variant="caption" sx={{ display: 'block', fontWeight: 600, color: '#4a5568', lineHeight: 1.2, fontSize: '0.7rem' }}>{feature.text}</Typography>
                            <Typography variant="caption" sx={{ display: 'block', fontWeight: 600, color: '#002f32', fontSize: '0.7rem' }}>{feature.subtext}</Typography>
                        </Box>
                    </Box>
                ))}
            </Box>


            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
                    <Typography variant="h5" sx={{ fontWeight: 800, color: '#002f32' }}>₹ {PACKAGE_DATA.price * memberCount}</Typography>
                    <Typography variant="body2" sx={{ textDecoration: 'line-through', color: '#ef5350', fontWeight: 600 }}>₹{PACKAGE_DATA.originalPrice * memberCount}</Typography>
                </Box>
                 <div>
                    <Button 
                        variant="outlined" 
                        endIcon={<KeyboardArrowDownIcon sx={{ fontSize: 16 }} />}
                        size="small"
                        onClick={handleClick}
                        sx={{ 
                            borderColor: '#b2dfdb', 
                            color: '#004d40', 
                            textTransform: 'none',
                            borderRadius: 1.5,
                            py: 0.2,
                            px: 1.5,
                            fontSize: '0.8rem',
                            fontWeight: 600
                        }}
                    >
                        {memberCount} Member{memberCount > 1 ? 's' : ''}
                    </Button>
                    <Menu
                        anchorEl={anchorEl}
                        open={open}
                        onClose={() => handleClose()}
                        MenuListProps={{
                            'aria-labelledby': 'basic-button',
                        }}
                    >
                        <MenuItem onClick={() => handleClose(1)}>1 Member</MenuItem>
                        <MenuItem onClick={() => handleClose(2)}>2 Members</MenuItem>
                        <MenuItem onClick={() => handleClose(3)}>3 Members</MenuItem>
                    </Menu>
                </div>
            </Box>
            
            <Typography variant="caption" sx={{ color: '#002f32', fontWeight: 600, mb: 2, display: 'block' }}>
                Or Pay ₹ 950 with taking Annual plan.
            </Typography>


            <Box sx={{ background: 'linear-gradient(90deg, #ffebee 0%, #e0f2f1 100%)', py: 0.5, px: 2, borderRadius: 4, mb: 3, display: 'flex', justifyContent: 'center' }}>
                <Typography variant="caption" sx={{ fontWeight: 700, color: 'black', fontSize: '0.7rem' }}>
                    + Add 1 more to Pay ₹ 950/person
                </Typography>
            </Box>
        </Box>


        <Box sx={{ 
            bgcolor: '#e0f2f1', 
            p: 2.5, 
            mt: 'auto', 
            display: 'flex', 
            gap: 2 
        }}>
            <Button 
                variant="outlined" 
                fullWidth 
                endIcon={<AddIcon />}
                sx={{ 
                    color: '#004d40', 
                    borderColor: '#004d40', 
                    textTransform: 'none', 
                    fontWeight: 700,
                    borderRadius: 2,
                    py: 1,
                    bgcolor: 'white',
                    borderWidth: '1.5px',
                    '&:hover': { borderWidth: '1.5px', bgcolor: 'white' }
                }}
            >
                Add to Cart
            </Button>
            <Button 
                variant="contained" 
                fullWidth 
                endIcon={<ArrowForwardIcon />}
                sx={{ 
                    bgcolor: '#004d40', 
                    color: 'white', 
                    textTransform: 'none', 
                    fontWeight: 700,
                    borderRadius: 2,
                    py: 1,
                    '&:hover': { bgcolor: '#00352c' }
                }}
            >
                Book Now
            </Button>
        </Box>
    </Paper>
  );
};
