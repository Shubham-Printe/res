import React, { useEffect, useState, useCallback } from 'react';
import {
  Dialog,
  DialogContent,
  IconButton,
  Box,
  Typography,
  CircularProgress,
  Alert,
  Fade,
} from '@mui/material';
import {
  Close as CloseIcon,
  PlayArrow as PlayIcon,
} from '@mui/icons-material';
import { tmdbApi } from '../services/tmdbApi';

function TrailerModal({ open, onClose, mediaType, mediaId, mediaTitle }) {
  const [videoId, setVideoId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTrailer = useCallback(async () => {
    setLoading(true);
    setError(null);
    setVideoId(null);

    try {
      if (process.env.NODE_ENV === 'development') {
        console.log('🎬 Fetching trailer for:', mediaTitle);
      }
      const data = await tmdbApi.getMediaVideos(mediaType, mediaId);
      
      // Look for official trailer first, then any YouTube video
      const trailer = data.results.find(video => 
        video.site === 'YouTube' && 
        (video.type === 'Trailer' || video.type === 'Teaser')
      ) || data.results.find(video => video.site === 'YouTube');

      if (trailer) {
        setVideoId(trailer.key);
        if (process.env.NODE_ENV === 'development') {
          console.log('✅ Found trailer:', trailer.name);
        }
      } else {
        setError('No trailer available for this content');
        if (process.env.NODE_ENV === 'development') {
          console.log('❌ No trailer found');
        }
      }
    } catch (err) {
      console.error('❌ Failed to fetch trailer:', err);
      setError('Failed to load trailer');
    } finally {
      setLoading(false);
    }
  }, [mediaType, mediaId, mediaTitle]);

  useEffect(() => {
    if (open && mediaId && mediaType) {
      fetchTrailer();
    }
  }, [open, mediaId, mediaType, fetchTrailer]);

  const handleClose = () => {
    setVideoId(null);
    setError(null);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="lg"
      fullWidth
      PaperProps={{
        sx: {
          backgroundColor: 'black',
          borderRadius: 2,
          overflow: 'hidden',
        },
      }}
      TransitionComponent={Fade}
      TransitionProps={{ timeout: 300 }}
    >
      {/* Close Button */}
      <IconButton
        onClick={handleClose}
        sx={{
          position: 'absolute',
          top: 16,
          right: 16,
          zIndex: 1000,
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          color: 'white',
          '&:hover': {
            backgroundColor: 'rgba(0, 0, 0, 0.9)',
          },
        }}
      >
        <CloseIcon />
      </IconButton>

      <DialogContent sx={{ p: 0, position: 'relative' }}>
        {loading && (
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: 400,
              color: 'white',
            }}
          >
            <CircularProgress color="primary" sx={{ mb: 2 }} />
            <Typography variant="body1">Loading trailer...</Typography>
          </Box>
        )}

        {error && (
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: 400,
              p: 3,
            }}
          >
            <Alert 
              severity="info" 
              sx={{ 
                backgroundColor: 'rgba(33, 150, 243, 0.1)',
                color: 'white',
                '& .MuiAlert-icon': { color: 'primary.main' }
              }}
            >
              <Typography variant="h6" gutterBottom>
                No Trailer Available
              </Typography>
              <Typography variant="body2">
                {error}. You can still view more details about "{mediaTitle}".
              </Typography>
            </Alert>
          </Box>
        )}

        {videoId && !loading && (
          <Box
            sx={{
              position: 'relative',
              paddingBottom: '56.25%', // 16:9 aspect ratio
              height: 0,
              overflow: 'hidden',
            }}
          >
            <iframe
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
              title={`${mediaTitle} - Trailer`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
              }}
            />
          </Box>
        )}

        {/* Title overlay */}
        {mediaTitle && (
          <Box
            sx={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              background: 'linear-gradient(transparent, rgba(0, 0, 0, 0.8))',
              p: 3,
              color: 'white',
            }}
          >
            <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <PlayIcon />
              {mediaTitle} - Trailer
            </Typography>
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default TrailerModal;