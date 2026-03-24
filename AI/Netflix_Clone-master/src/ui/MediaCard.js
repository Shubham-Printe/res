import React, { useState, Fragment } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  CardMedia,
  CardContent,
  Box,
  Chip,
  IconButton,
  Skeleton,
  Typography,
} from '@mui/material';
import {
  PlayArrow as PlayIcon,
  Info as InfoIcon,
  Star as StarIcon,
} from '@mui/icons-material';
import { getImageUrl } from '../services/tmdbApi';
import TrailerModal from './TrailerModal';

function MediaCard({ media, mediaType, isLarge }) {
  const navigate = useNavigate();
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);
  const [showTrailer, setShowTrailer] = useState(false);
  const [isPlayingTrailer, setIsPlayingTrailer] = useState(false);

  const handleCardClick = (e) => {
    // Don't navigate if we're currently playing a trailer
    if (isPlayingTrailer) {
      return;
    }
    
    const mediaId = media.id;
    const type = mediaType || media.media_type || 'movie';
    navigate(`/${type}/${mediaId}`);
  };

  const handlePlayClick = (e) => {
    e.stopPropagation();
    e.preventDefault();
    setIsPlayingTrailer(true);
    setShowTrailer(true);
  };

  const handleInfoClick = (e) => {
    e.stopPropagation();
    e.preventDefault();
    handleCardClick();
  };

  const title = media.title || media.name || media.original_name || 'Unknown Title';
  const imagePath = media.poster_path || media.backdrop_path;
  const imageUrl = getImageUrl(imagePath, isLarge ? 'w500' : 'w300');

  return (
    <Fragment>
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'transparent',
        color: 'white',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'scale(1.05)',
          zIndex: 1,
        },
        '&:hover .media-actions': {
          opacity: 1,
        },
      }}
    >
      <Box sx={{ position: 'relative' }}>
        {imageLoading && (
          <Skeleton
            variant="rectangular"
            height={isLarge ? 400 : 300}
            animation="wave"
            sx={{ borderRadius: 1 }}
          />
        )}
        
        <CardMedia
          component="img"
          height={isLarge ? 400 : 300}
          image={imageError ? '/api/placeholder/300/400' : imageUrl}
          alt={title}
          onError={() => setImageError(true)}
          onLoad={() => setImageLoading(false)}
          onClick={handleCardClick}
          sx={{
            display: imageLoading ? 'none' : 'block',
            objectFit: 'cover',
            cursor: 'pointer',
          }}
        />

        {/* Overlay with actions */}
        <Box
          className="media-actions"
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: 0,
            transition: 'opacity 0.3s ease',
            borderRadius: 1,
          }}
        >
          <Box sx={{ display: 'flex', gap: 1 }}>
            <IconButton
              onClick={handlePlayClick}
              sx={{
                backgroundColor: 'primary.main',
                color: 'white',
                '&:hover': {
                  backgroundColor: 'primary.dark',
                },
              }}
            >
              <PlayIcon />
            </IconButton>
            <IconButton
              onClick={handleInfoClick}
              sx={{
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                color: 'white',
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.3)',
                },
              }}
            >
              <InfoIcon />
            </IconButton>
          </Box>
        </Box>

        {/* Rating chip */}
        {media.vote_average > 0 && (
          <Chip
            icon={<StarIcon />}
            label={media.vote_average.toFixed(1)}
            size="small"
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
              backgroundColor: 'rgba(0, 0, 0, 0.7)',
              color: 'white',
              fontWeight: 'bold',
            }}
          />
        )}
      </Box>

      <CardContent 
        sx={{ flexGrow: 1, p: 1, cursor: 'pointer' }}
        onClick={handleCardClick}
      >
        <Typography
          variant="body2"
          component="h3"
          sx={{
            fontWeight: 600,
            fontSize: '0.9rem',
            lineHeight: 1.2,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            mb: 0.5,
          }}
        >
          {title}
        </Typography>

        {(media.release_date || media.first_air_date) && (
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ fontSize: '0.75rem' }}
          >
            {new Date(media.release_date || media.first_air_date).getFullYear()}
          </Typography>
        )}
      </CardContent>
    </Card>
    
    {/* Trailer Modal - Outside Card to prevent event conflicts */}
    <TrailerModal
      open={showTrailer}
      onClose={() => {
        setShowTrailer(false);
        setIsPlayingTrailer(false);
      }}
      mediaType={mediaType || media.media_type || 'movie'}
      mediaId={media.id}
      mediaTitle={title}
    />
    </Fragment>
  );
}

export default MediaCard;
