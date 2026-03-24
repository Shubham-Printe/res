import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  Chip,
  CircularProgress,
  Alert,
  Stack,
  Container,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Star as StarIcon,
  Schedule as ScheduleIcon,
  PlayArrow as PlayArrowIcon,
} from '@mui/icons-material';
import Header from '../ui/Header';
import TrailerModal from '../ui/TrailerModal';
import { tmdbApi, getImageUrl, getBackdropUrl } from '../services/tmdbApi';

function MovieDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [media, setMedia] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    const fetchMediaDetails = async () => {
      setLoading(true);
      setError(null);

      try {
        // Try movie first, then TV if movie fails
        let response;
        try {
          response = await tmdbApi.getMovieDetails(id);
        } catch (movieError) {
          response = await tmdbApi.getTVShowDetails(id);
        }
        
        setMedia(response);
      } catch (err) {
        console.error('Failed to fetch media details:', err);
        setError('Failed to load details. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchMediaDetails();
    }
  }, [id]);

  const handleGoBack = () => {
    navigate(-1);
  };

  const handlePlayTrailer = () => {
    setShowTrailer(true);
  };

  if (loading) {
    return (
      <Box sx={{ backgroundColor: 'background.default', minHeight: '100vh' }}>
        <Header />
        <Box sx={{ pt: 8, display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
          <Stack alignItems="center" spacing={2}>
            <CircularProgress color="primary" />
            <Typography variant="body1" color="text.secondary">
              Loading details...
            </Typography>
          </Stack>
        </Box>
      </Box>
    );
  }
  
  if (error) {
    return (
      <Box sx={{ backgroundColor: 'background.default', minHeight: '100vh' }}>
        <Header />
        <Container maxWidth="md" sx={{ pt: 8, pb: 4 }}>
          <Alert 
            severity="error" 
            action={
              <Button color="inherit" size="small" onClick={handleGoBack}>
                Go Back
              </Button>
            }
          >
            {error}
          </Alert>
        </Container>
      </Box>
    );
  }

  if (!media) return null;

  const title = media.title || media.name || media.original_name;
  const releaseDate = media.release_date || media.first_air_date;
  const runtime = media.runtime || (media.episode_run_time && media.episode_run_time[0]);

  return (
    <Box sx={{ backgroundColor: 'background.default', minHeight: '100vh' }}>
      <Header />
      
      <Box 
        sx={{
          minHeight: '70vh',
          backgroundImage: `url(${getBackdropUrl(media.backdrop_path)})`,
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
        <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 2, p: 4, pt: 16 }}>
          <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
            <Button
              startIcon={<ArrowBackIcon />}
              onClick={handleGoBack}
              variant="contained"
              sx={{
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: 'white',
                fontWeight: 'bold',
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                },
              }}
            >
              Back
            </Button>
            
            <Button
              startIcon={<PlayArrowIcon />}
              onClick={handlePlayTrailer}
              variant="contained"
              color="primary"
              size="large"
              sx={{
                fontWeight: 'bold',
                px: 3,
                py: 1,
                '&:hover': {
                  transform: 'scale(1.05)',
                  transition: 'transform 0.2s ease',
                },
              }}
            >
              Play Trailer
            </Button>
          </Stack>
          
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'auto 1fr' }, gap: 4, alignItems: 'start' }}>
            <Box sx={{ width: { xs: 200, md: 300 }, mx: { xs: 'auto', md: 0 } }}>
              <Box
                component="img"
                src={getImageUrl(media.poster_path, 'w500')}
                alt={title}
                sx={{
                  width: '100%',
                  borderRadius: 2,
                  boxShadow: 4,
                }}
              />
            </Box>
            
            <Box>
              <Typography
                variant="h2"
                component="h1"
                sx={{
                  mb: 2,
                  fontSize: { xs: '2rem', md: '3rem' },
                  fontWeight: 'bold',
                }}
              >
                {title}
              </Typography>
              
              <Stack direction="row" spacing={1} sx={{ mb: 2, flexWrap: 'wrap', gap: 1 }}>
                {media.vote_average > 0 && (
                  <Chip
                    icon={<StarIcon />}
                    label={`${media.vote_average.toFixed(1)}`}
                    color="warning"
                    size="small"
                  />
                )}
                
                {releaseDate && (
                  <Chip
                    label={new Date(releaseDate).getFullYear()}
                    variant="outlined"
                    size="small"
                  />
                )}
                
                {runtime && (
                  <Chip
                    icon={<ScheduleIcon />}
                    label={`${runtime} min`}
                    variant="outlined"
                    size="small"
                  />
                )}
              </Stack>

              {media.genres && media.genres.length > 0 && (
                <Stack direction="row" spacing={1} sx={{ mb: 2, flexWrap: 'wrap', gap: 1 }}>
                  {media.genres.map(genre => (
                    <Chip
                      key={genre.id}
                      label={genre.name}
                      size="small"
                    />
                  ))}
                </Stack>
              )}

              {media.overview && (
                <Box sx={{ mb: 2 }}>
                  <Typography variant="h6" sx={{ mb: 1 }}>
                    Overview
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {media.overview}
                  </Typography>
                </Box>
              )}

              {media.tagline && (
                <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
                  "{media.tagline}"
                </Typography>
              )}
            </Box>
          </Box>
        </Container>
      </Box>
      
      {/* Trailer Modal */}
      {media && (
        <TrailerModal
          open={showTrailer}
          onClose={() => setShowTrailer(false)}
          mediaType={media.title ? 'movie' : 'tv'}
          mediaId={media.id}
          mediaTitle={title}
        />
      )}
    </Box>
  );
}

export default MovieDetailPage;
