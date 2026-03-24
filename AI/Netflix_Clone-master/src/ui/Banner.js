import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Button,
  Chip,
  CircularProgress,
  Alert,
  Stack,
} from '@mui/material';
import {
  PlayArrow as PlayIcon,
  Info as InfoIcon,
  Star as StarIcon,
} from '@mui/icons-material';
import { tmdbApi, getBackdropUrl } from '../services/tmdbApi';
import TrailerModal from './TrailerModal';

function Banner() {
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    const fetchMovie = async () => {
      setLoading(true);
      setError(null);
      
      try {
        console.log('🎬 Fetching banner content from TMDB API...');
        
        // Get Netflix Originals for the banner
        const data = await tmdbApi.getNetflixOriginals();
        
        if (data.results && data.results.length > 0) {
          const randomIndex = Math.floor(Math.random() * Math.min(5, data.results.length));
          setMovie(data.results[randomIndex]);
          console.log('✅ Successfully loaded banner content from TMDB API');
        } else {
          throw new Error('No content available');
        }
      } catch (err) {
        console.error('❌ Failed to load banner content:', err);
        setError(err.message || 'Failed to load featured content');
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, []);

  const handlePlayClick = () => {
    if (movie) {
      setShowTrailer(true);
    }
  };

  const handleMoreInfoClick = () => {
    if (movie) {
      navigate(`/tv/${movie.id}`);
    }
  };

  const truncateText = (text, maxLength) => {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + '...';
  };

  if (loading) {
    return (
      <Box
        sx={{
          height: { xs: '50vh', md: '70vh' },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'background.default',
        }}
      >
        <Stack alignItems="center" spacing={2}>
          <CircularProgress color="primary" />
          <Typography variant="body1" color="text.secondary">
            Loading featured content...
          </Typography>
        </Stack>
      </Box>
    );
  }

  if (error || !movie) {
    return (
      <Box
        sx={{
          height: { xs: '50vh', md: '70vh' },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'background.default',
          p: 3,
        }}
      >
        <Alert 
          severity="error" 
          action={
            <Button color="inherit" size="small" onClick={() => window.location.reload()}>
              Retry
            </Button>
          }
        >
          {error || 'Unable to load featured content'}
        </Alert>
      </Box>
    );
  }

  const title = movie.title || movie.name || movie.original_name;
  const backgroundImage = getBackdropUrl(movie.backdrop_path);

  return (
    <Box
      sx={{
        height: { xs: '50vh', md: '70vh' },
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        position: 'relative',
        display: 'flex',
        alignItems: 'flex-end',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(to bottom, rgba(20, 20, 20, 0.3) 0%, rgba(20, 20, 20, 0.7) 70%, rgba(20, 20, 20, 1) 100%)',
        },
      }}
    >
      <Box
        sx={{
          position: 'relative',
          zIndex: 2,
          p: { xs: 2, md: 4 },
          maxWidth: '100%',
          width: '100%',
        }}
      >
        <Box
          sx={{
            maxWidth: { xs: '100%', md: '50%' },
            mb: 3,
          }}
        >
          <Typography
            variant="h2"
            component="h1"
            sx={{
              mb: 2,
              fontSize: { xs: '2rem', md: '3rem' },
              fontWeight: 'bold',
              lineHeight: 1.1,
            }}
          >
            {title}
          </Typography>

          {movie.overview && (
            <Typography
              variant="body1"
              sx={{
                mb: 2,
                fontSize: { xs: '0.9rem', md: '1.1rem' },
                lineHeight: 1.4,
                color: 'text.secondary',
              }}
            >
              {truncateText(movie.overview, 200)}
            </Typography>
          )}

          <Stack direction="row" spacing={1} sx={{ mb: 2, flexWrap: 'wrap', gap: 1 }}>
            {movie.vote_average > 0 && (
              <Chip
                icon={<StarIcon />}
                label={`${movie.vote_average.toFixed(1)}`}
                color="warning"
                size="small"
              />
            )}
            
            {movie.first_air_date && (
              <Chip
                label={new Date(movie.first_air_date).getFullYear()}
                variant="outlined"
                size="small"
              />
            )}
            
            <Chip
              label="TV Series"
              variant="outlined"
              size="small"
            />
          </Stack>

          <Stack direction="row" spacing={2} sx={{ flexWrap: 'wrap', gap: 1 }}>
            <Button
              variant="contained"
              startIcon={<PlayIcon />}
              onClick={handlePlayClick}
              sx={{
                backgroundColor: 'primary.main',
                '&:hover': {
                  backgroundColor: 'primary.dark',
                },
              }}
            >
              Play
            </Button>
            <Button
              variant="outlined"
              startIcon={<InfoIcon />}
              onClick={handleMoreInfoClick}
              sx={{
                borderColor: 'text.secondary',
                color: 'text.primary',
                '&:hover': {
                  borderColor: 'primary.main',
                  color: 'primary.main',
                },
              }}
            >
              More Info
            </Button>
          </Stack>
        </Box>
      </Box>
      
      {/* Trailer Modal */}
      {movie && (
        <TrailerModal
          open={showTrailer}
          onClose={() => setShowTrailer(false)}
          mediaType="tv"
          mediaId={movie.id}
          mediaTitle={movie.title || movie.name || movie.original_name}
        />
      )}
    </Box>
  );
}

export default Banner;