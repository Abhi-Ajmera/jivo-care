'use client';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import ThumbUpOutlinedIcon from '@mui/icons-material/ThumbUpOutlined';
import SupportAgentOutlinedIcon from '@mui/icons-material/SupportAgentOutlined';

import FeatureCard from './common/FeatureCard';

export default function BookTestWithUs() {
  return (
    <Box sx={{ backgroundColor: '#eefcfd', pt: 10, pb: 0, position: 'relative', overflow: 'hidden' }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: { xs: 'center', md: 'flex-end' } }}>

            <Box sx={{ flex: 1.2, zIndex: 2, pr: { md: 2 }, pb: { xs: 5, md: 10 } }}>
                <Typography variant="h4" component="h2" sx={{ color: '#003c40', fontWeight: 800, mb: 1 }}>
                     Why Book Tests With Us ?
                </Typography>
                <Typography variant="body1" sx={{ color: '#4a5568', mb: 3, maxWidth: 600, lineHeight: 1.6 }}>
                    According to the study presented at the 78th UN General Assembly, Jivo Care’s tests are up to 8 times more cost-effective than national treatment coverage.
                </Typography>

                <Box sx={{ 
                    display: 'grid', 
                    gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(3, 1fr)' }, 
                    gap: 3, 
                }}>
                    <FeatureCard 
                        icon={<VerifiedUserOutlinedIcon sx={{ fontSize: 32 }} />}
                        title="Quality"
                        description="Follow Stringent Quality Control Practices"
                    />
                    <FeatureCard 
                        icon={<LocalShippingOutlinedIcon sx={{ fontSize: 32 }} />}
                        title="On-Time Services"
                        description="Sample Collection & Reports"
                    />
                    <FeatureCard 
                        icon={<ThumbUpOutlinedIcon sx={{ fontSize: 32 }} />}
                        title="Convenience"
                        description="At-Home & In-Lab Services"
                    />
                    <FeatureCard 
                        icon={<CalendarMonthOutlinedIcon sx={{ fontSize: 32 }} />} 
                        title="Availability"
                        description="365 days a year"
                    />
                     <FeatureCard 
                        icon={<SupportAgentOutlinedIcon sx={{ fontSize: 32 }} />}
                        title="Expert Assistance"
                        description="On-Demand Report Consultation"
                    />
                </Box>
            </Box>


            <Box sx={{ 
                flex: 0.8, 
                position: 'relative', 
                display: { xs: 'none', md: 'flex' },
                justifyContent: 'center',
                alignItems: 'flex-end',
                minHeight: 480,
                mb: -1 
            }}>

                <Box sx={{
                    position: 'absolute',
                    width: 700, 
                    height: 700,
                    backgroundColor: '#f7b7b7',
                    borderRadius: '50%',
                    bottom: -380, 
                    right: -320, 
                    zIndex: 0,
                }} />
                

                <Box 
                    component="img"
                    src="/doctor.png" 
                    alt="Doctor"
                    sx={{
                        position: 'relative',
                        zIndex: 1,
                        width: '100%',
                        maxWidth: 600, 
                        height: 'auto',
                        objectFit: 'contain',
                        transform: 'scale(1.2)',
                        transformOrigin: 'bottom center'
                    }}
                />
            </Box>
        </Box>
      </Container>
    </Box>
  );
}
