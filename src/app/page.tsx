'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import DiagnosticTests from '@/components/DiagnosticTests';
import Box from '@mui/material/Box';
import BookTestWithUs from '@/components/BookTestWithUs';
import HealthPackages from '@/components/HealthPackages';

export default function Home() {
  const [location, setLocation] = useState('Gurgaon, Haryana');

  return (
    <Box component="main">
       <Navbar location={location} setLocation={setLocation} />
       <HeroSection location={location} setLocation={setLocation} />
       <DiagnosticTests />
       <BookTestWithUs />
       <HealthPackages />
    </Box>
  );
}
