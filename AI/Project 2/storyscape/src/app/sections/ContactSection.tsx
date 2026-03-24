'use client';

import { motion } from 'framer-motion';
import { 
  Box, 
  Container
} from '@mui/material';
import { useTheme as useCustomTheme } from '@/contexts/ThemeContext';
import { useBranding, useConfig } from '@/hooks/usePortfolioData';
import { ParallaxBlob } from '@/components/effects';
import { FloatingParticles } from '@/components/effects';
import { 
  ContactHeader, 
  ContactInfo, 
  ContactForm 
} from './ContactSection/index';

interface ContactSectionProps {
  id: string;
}

export default function ContactSection({ id }: ContactSectionProps) {
  const { mode } = useCustomTheme();
  const branding = useBranding();
  const config = useConfig();

  // Don't render if section is disabled
  if (!config.sections.contact) {
    return null;
  }

  return (
    <Box id={id}
      sx={{
        py: { xs: 8, md: 12 },
        background: mode === 'dark' ? '#0f0f14' : '#fafafa',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Floating Particles */}
      {config.showParticles && (
        <FloatingParticles count={8} />
      )}
      
      {/* Parallax Background Elements */}
      <ParallaxBlob
        size={200}
        color="rgba(139, 92, 246, 0.12)"
        speed={0.2}
        position={{ top: '20%', right: '5%' }}
      />
      <ParallaxBlob
        size={150}
        color="rgba(59, 130, 246, 0.12)"
        speed={0.3}
        position={{ bottom: '25%', left: '8%' }}
      />

      <Container maxWidth="lg">
        <ContactHeader />

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' },
            gap: 8,
            alignItems: 'start',
          }}
        >
          {/* Contact Information */}
          <ContactInfo />

          {/* Contact Form */}
          <ContactForm />
        </Box>
      </Container>
    </Box>
  );
}
