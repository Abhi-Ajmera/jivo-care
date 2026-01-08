'use client';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';

import TestCard from './diagnostic/TestCard';

const marqueeKeyframes = {
  '0%': { transform: 'translateX(0)' },
  '100%': { transform: 'translateX(-50%)' },
};

export default function DiagnosticTests() {
  const originalTests = [
    { title: 'Covid 19', image: '/hand-heart.png' },
    { title: 'Pregnancy', image: '/pregnancy.png' },
    { title: 'Diabetes', image: '/blood-sampling.png' },
    { title: 'Vitamin', image: '/pills.png' },
    { title: 'Blood', image: '/heart.png' },
    { title: 'Liver', image: '/hand-heart.png' }, 
    { title: 'Vitamin', image: '/pregnancy.png' }, 
    { title: 'Blood', image: '/blood-sampling.png' },
  ];
  
  const tests = [...originalTests, ...originalTests];

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' }, mb: 4, gap: 2 }}>
        <Box>
             <Typography variant="h4" component="h2" sx={{ fontWeight: 700, mb: 1, color: '#003c40' }}>
                Advanced Diagnostic Tests for Your Body's Vital Organs
            </Typography>
            <Typography variant="body1" color="text.secondary">
                Explore our comprehensive range of diagnostic tests tailored for vital body organs.
            </Typography>
        </Box>
        <Button 
            variant="outlined" 
            endIcon={<ArrowOutwardIcon />}
            sx={{ 
                borderColor: '#ccc', 
                color: '#333',
                height: 48,
                px: 3,
                textTransform: 'none',
                borderRadius: 2
            }}
        >
            View All
        </Button>
      </Box>

      <Box sx={{ 
        overflow: 'hidden', 
        width: '100%',
        py: 2,
        maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' 
      }}>
          <Box sx={{ 
            display: 'flex', 
            gap: 3, 
            width: 'max-content',
            animation: 'marquee 20s linear infinite',
            '@keyframes marquee': marqueeKeyframes,
            '&:hover': {
                animationPlayState: 'paused' 
            }
          }}>
            {tests.map((test, index) => (
                <TestCard key={index} title={test.title} image={test.image} />
            ))}
          </Box>
      </Box>

    </Container>
  );
}
