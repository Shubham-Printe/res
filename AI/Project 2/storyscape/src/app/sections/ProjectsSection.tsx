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
  ProjectsHeader, 
  ProjectsGrid
} from './ProjectsSection/index';

interface ProjectsSectionProps {
  id: string;
}

export default function ProjectsSection({ id }: ProjectsSectionProps) {
  const { mode } = useCustomTheme();
  const branding = useBranding();
  const config = useConfig();

  // Don't render if section is disabled
  if (!config.sections.projects) {
    return null;
  }

  return (
    <Box id={id}
      sx={{
        py: { xs: 8, md: 12 },
        background: mode === 'dark' ? '#0d0a0c' : '#f5f8fc',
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
        size={250}
        color="rgba(139, 92, 246, 0.12)"
        speed={0.2}
        position={{ top: '15%', left: '5%' }}
      />
      <ParallaxBlob
        size={180}
        color="rgba(59, 130, 246, 0.12)"
        speed={0.3}
        position={{ bottom: '20%', right: '10%' }}
      />

      <Container maxWidth="lg">
        <ProjectsHeader />
        <ProjectsGrid />
      </Container>
    </Box>
  );
}
