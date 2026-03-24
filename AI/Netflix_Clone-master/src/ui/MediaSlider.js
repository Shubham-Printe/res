import React, { useState, useEffect, useRef } from "react";
import {
  Box,
  Typography,
  Alert,
  Button,
  Skeleton,
  IconButton,
} from '@mui/material';
import {
  Refresh as RefreshIcon,
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
} from '@mui/icons-material';
import MediaCard from "./MediaCard";
import { tmdbApi } from '../services/tmdbApi';

function MediaSlider({ title, apiMethod, isLarge }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const maxRetries = 2;
  const hasFetched = useRef(false);
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    // Prevent multiple simultaneous requests
    if (hasFetched.current) return;
    hasFetched.current = true;

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        if (process.env.NODE_ENV === 'development') {
          console.log(`🎬 Fetching ${title} from TMDB API...`);
        }
        
        // Call the specific API method
        const data = await tmdbApi[apiMethod]();
        
        if (data.results && data.results.length > 0) {
          setItems(data.results);
          setRetryCount(0);
          if (process.env.NODE_ENV === 'development') {
            console.log(`✅ Successfully loaded ${title}:`, data.results.length, 'items');
          }
        } else {
          throw new Error('No content available');
        }
      } catch (err) {
        console.error(`❌ Failed to load ${title}:`, err);
        setError(err.message || 'Failed to load content');
        
        // Retry logic
        if (retryCount < maxRetries) {
          if (process.env.NODE_ENV === 'development') {
            console.log(`🔄 Retrying ${title} (${retryCount + 1}/${maxRetries})...`);
          }
          setTimeout(() => {
            setRetryCount(prev => prev + 1);
            hasFetched.current = false; // Allow retry
          }, 1000 * (retryCount + 1)); // Exponential backoff
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [title, apiMethod, retryCount]);

  // Update scroll button states
  useEffect(() => {
    const updateScrollButtons = () => {
      if (scrollContainerRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
        setCanScrollLeft(scrollLeft > 0);
        setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
      }
    };

    const scrollContainer = scrollContainerRef.current;
    if (scrollContainer) {
      updateScrollButtons();
      scrollContainer.addEventListener('scroll', updateScrollButtons);
      return () => scrollContainer.removeEventListener('scroll', updateScrollButtons);
    }
  }, [items]);

  const handleRetry = () => {
    setRetryCount(0);
    hasFetched.current = false;
    setError(null);
  };

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300;
      const newScrollPosition = direction === 'left' 
        ? scrollPosition - scrollAmount 
        : scrollPosition + scrollAmount;
      
      scrollContainerRef.current.scrollTo({
        left: newScrollPosition,
        behavior: 'smooth'
      });
      setScrollPosition(newScrollPosition);
    }
  };

  const renderSkeletons = () => (
    <Box
      sx={{
        display: 'flex',
        gap: 2,
        overflowX: 'hidden',
        pb: 1,
      }}
    >
      {Array.from({ length: 6 }).map((_, index) => (
        <Box key={index} sx={{ minWidth: isLarge ? 300 : 200, flexShrink: 0 }}>
          <Skeleton
            variant="rectangular"
            width="100%"
            height={isLarge ? 450 : 300}
            sx={{ borderRadius: 2, mb: 1 }}
          />
          <Skeleton variant="text" width="80%" />
          <Skeleton variant="text" width="60%" />
        </Box>
      ))}
    </Box>
  );

  if (loading) {
    return (
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h5"
          component="h2"
          sx={{
            mb: 2,
            fontWeight: 'bold',
            color: 'text.primary',
          }}
        >
          {title}
        </Typography>
        {renderSkeletons()}
      </Box>
    );
  }

  if (error && retryCount >= maxRetries) {
    return (
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h5"
          component="h2"
          sx={{
            mb: 2,
            fontWeight: 'bold',
            color: 'text.primary',
          }}
        >
          {title}
        </Typography>
        <Alert
          severity="error"
          action={
            <Button
              color="inherit"
              size="small"
              startIcon={<RefreshIcon />}
              onClick={handleRetry}
            >
              Retry
            </Button>
          }
        >
          {error}
        </Alert>
      </Box>
    );
  }

  if (!items.length) {
    return (
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h5"
          component="h2"
          sx={{
            mb: 2,
            fontWeight: 'bold',
            color: 'text.primary',
          }}
        >
          {title}
        </Typography>
        <Alert severity="info">
          No content available for this category.
        </Alert>
      </Box>
    );
  }

  return (
    <Box sx={{ mb: 4, position: 'relative' }}>
      <Typography
        variant="h5"
        component="h2"
        sx={{
          mb: 2,
          fontWeight: 'bold',
          color: 'text.primary',
        }}
      >
        {title}
      </Typography>

      {/* Scroll Buttons */}
      {canScrollLeft && (
        <IconButton
          onClick={() => scroll('left')}
          sx={{
            position: 'absolute',
            left: -20,
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 2,
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            color: 'white',
            '&:hover': {
              backgroundColor: 'rgba(0, 0, 0, 0.9)',
            },
          }}
        >
          <ChevronLeftIcon />
        </IconButton>
      )}

      {canScrollRight && (
        <IconButton
          onClick={() => scroll('right')}
          sx={{
            position: 'absolute',
            right: -20,
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 2,
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            color: 'white',
            '&:hover': {
              backgroundColor: 'rgba(0, 0, 0, 0.9)',
            },
          }}
        >
          <ChevronRightIcon />
        </IconButton>
      )}

      {/* Media Items Container */}
      <Box
        ref={scrollContainerRef}
        sx={{
          display: 'flex',
          gap: 2,
          overflowX: 'auto',
          overflowY: 'hidden',
          pb: 1,
          scrollbarWidth: 'thin',
          scrollbarColor: '#564d4d #141414',
          '&::-webkit-scrollbar': {
            height: 8,
          },
          '&::-webkit-scrollbar-track': {
            backgroundColor: '#141414',
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: '#564d4d',
            borderRadius: 4,
            '&:hover': {
              backgroundColor: '#7a7373',
            },
          },
        }}
      >
        {items.map((item) => (
          <Box
            key={item.id}
            sx={{
              minWidth: isLarge ? 300 : 200,
              flexShrink: 0,
            }}
          >
            <MediaCard
              media={item}
              mediaType={item.media_type || (item.first_air_date ? 'tv' : 'movie')}
              isLarge={isLarge}
            />
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default MediaSlider;