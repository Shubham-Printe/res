import React, { useState, useEffect, useCallback } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Button,
  Card,
  CardContent,
  CardMedia,
  Skeleton,
  Alert,
  Pagination,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Slider,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  TextField,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  ExpandMore as ExpandMoreIcon,
  GridView as GridViewIcon,
  ViewList as ListViewIcon,
  FilterList as FilterIcon,
  Clear as ClearIcon,
  Search as SearchIcon,
  PlayArrow as PlayIcon,
  Info as InfoIcon,
  Star as StarIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import Header from '../ui/Header';
import MediaCard from '../ui/MediaCard';
import { tmdbApi, getImageUrl } from '../services/tmdbApi';

const GENRES = {
  movie: [
    { id: 28, name: 'Action' },
    { id: 12, name: 'Adventure' },
    { id: 16, name: 'Animation' },
    { id: 35, name: 'Comedy' },
    { id: 80, name: 'Crime' },
    { id: 99, name: 'Documentary' },
    { id: 18, name: 'Drama' },
    { id: 10751, name: 'Family' },
    { id: 14, name: 'Fantasy' },
    { id: 36, name: 'History' },
    { id: 27, name: 'Horror' },
    { id: 10402, name: 'Music' },
    { id: 9648, name: 'Mystery' },
    { id: 878, name: 'Science Fiction' },
    { id: 10770, name: 'TV Movie' },
    { id: 53, name: 'Thriller' },
    { id: 10752, name: 'War' },
    { id: 37, name: 'Western' },
  ],
  tv: [
    { id: 10759, name: 'Action & Adventure' },
    { id: 16, name: 'Animation' },
    { id: 35, name: 'Comedy' },
    { id: 80, name: 'Crime' },
    { id: 99, name: 'Documentary' },
    { id: 18, name: 'Drama' },
    { id: 10751, name: 'Family' },
    { id: 10762, name: 'Kids' },
    { id: 9648, name: 'Mystery' },
    { id: 10763, name: 'News' },
    { id: 10764, name: 'Reality' },
    { id: 10765, name: 'Sci-Fi & Fantasy' },
    { id: 10766, name: 'Soap' },
    { id: 10767, name: 'Talk' },
    { id: 10768, name: 'War & Politics' },
    { id: 37, name: 'Western' },
  ],
};

const SORT_OPTIONS = [
  { value: 'popularity.desc', label: 'Most Popular' },
  { value: 'popularity.asc', label: 'Least Popular' },
  { value: 'vote_average.desc', label: 'Highest Rated' },
  { value: 'vote_average.asc', label: 'Lowest Rated' },
  { value: 'release_date.desc', label: 'Newest First' },
  { value: 'release_date.asc', label: 'Oldest First' },
  { value: 'title.asc', label: 'A-Z' },
  { value: 'title.desc', label: 'Z-A' },
];

function BrowsePage() {
  const navigate = useNavigate();
  
  // State management
  const [contentType, setContentType] = useState('movie');
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('popularity.desc');
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [yearRange, setYearRange] = useState([1990, new Date().getFullYear()]);
  const [ratingRange, setRatingRange] = useState([0, 10]);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  
  // Data state
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filtersExpanded, setFiltersExpanded] = useState(false);

  // Fetch content based on filters
  const fetchContent = useCallback(async (page = 1) => {
    setLoading(true);
    setError(null);

    try {
      let response;
      
      if (searchQuery.trim()) {
        // Search mode
        if (contentType === 'movie') {
          response = await tmdbApi.searchMovies(searchQuery, page);
        } else {
          response = await tmdbApi.searchTVShows(searchQuery, page);
        }
      } else {
        // Discovery mode with filters
        const params = {
          page,
          sort_by: sortBy,
          'vote_average.gte': ratingRange[0],
          'vote_average.lte': ratingRange[1],
        };

        // Add genre filter
        if (selectedGenres.length > 0) {
          params.with_genres = selectedGenres.join(',');
        }

        // Add year filter
        if (contentType === 'movie') {
          params['primary_release_date.gte'] = `${yearRange[0]}-01-01`;
          params['primary_release_date.lte'] = `${yearRange[1]}-12-31`;
          response = await tmdbApi.discoverMovies(params);
        } else {
          params['first_air_date.gte'] = `${yearRange[0]}-01-01`;
          params['first_air_date.lte'] = `${yearRange[1]}-12-31`;
          response = await tmdbApi.discoverTVShows(params);
        }
      }

      setItems(response.results || []);
      setTotalPages(Math.min(response.total_pages || 1, 500)); // TMDB limits to 500 pages
      setCurrentPage(page);
    } catch (err) {
      console.error('Failed to fetch content:', err);
      setError(err.message || 'Failed to load content');
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [contentType, sortBy, selectedGenres, yearRange, ratingRange, searchQuery]);

  // Initial load and filter changes
  useEffect(() => {
    fetchContent(1);
  }, [fetchContent]);

  // Handle filter changes
  const handleContentTypeChange = (event, newType) => {
    if (newType !== null) {
      setContentType(newType);
      setSelectedGenres([]); // Clear genres when switching content type
      setCurrentPage(1);
    }
  };

  const handleGenreToggle = (genreId) => {
    setSelectedGenres(prev => 
      prev.includes(genreId) 
        ? prev.filter(id => id !== genreId)
        : [...prev, genreId]
    );
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setSelectedGenres([]);
    setYearRange([1990, new Date().getFullYear()]);
    setRatingRange([0, 10]);
    setSearchQuery('');
    setSortBy('popularity.desc');
    setCurrentPage(1);
  };

  const handlePageChange = (event, page) => {
    fetchContent(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearch = () => {
    setCurrentPage(1);
    fetchContent(1);
  };

  const handleSearchKeyPress = (event) => {
    if (event.key === 'Enter') {
      handleSearch();
    }
  };

  const renderSkeletons = () => (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: 'repeat(2, 1fr)',
          sm: 'repeat(3, 1fr)',
          md: 'repeat(4, 1fr)',
          lg: 'repeat(5, 1fr)',
          xl: 'repeat(6, 1fr)',
        },
        gap: 3,
      }}
    >
      {Array.from({ length: 20 }).map((_, index) => (
        <Card key={index}>
          <Skeleton variant="rectangular" height={300} />
          <CardContent>
            <Skeleton variant="text" />
            <Skeleton variant="text" width="60%" />
          </CardContent>
        </Card>
      ))}
    </Box>
  );

  const currentGenres = GENRES[contentType] || [];

  return (
    <Box sx={{ backgroundColor: 'background.default', minHeight: '100vh' }}>
      <Header />
      
      <Container maxWidth="xl" sx={{ pt: 12, pb: 4 }}>
        {/* Page Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h3" component="h1" sx={{ mb: 2, fontWeight: 'bold' }}>
            Browse {contentType === 'movie' ? 'Movies' : 'TV Shows'}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Discover your next favorite {contentType === 'movie' ? 'movie' : 'show'} with advanced filtering and sorting options.
          </Typography>
        </Box>

        {/* Controls Bar */}
        <Box sx={{ mb: 4 }}>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} alignItems="center" justifyContent="space-between">
            {/* Content Type Toggle */}
            <ToggleButtonGroup
              value={contentType}
              exclusive
              onChange={handleContentTypeChange}
              aria-label="content type"
              size="small"
            >
              <ToggleButton value="movie">Movies</ToggleButton>
              <ToggleButton value="tv">TV Shows</ToggleButton>
            </ToggleButtonGroup>

            {/* Search Bar */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: { xs: '100%', md: 300 } }}>
              <TextField
                fullWidth
                size="small"
                placeholder={`Search ${contentType === 'movie' ? 'movies' : 'TV shows'}...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleSearchKeyPress}
                InputProps={{
                  endAdornment: (
                    <IconButton size="small" onClick={handleSearch}>
                      <SearchIcon />
                    </IconButton>
                  ),
                }}
              />
            </Box>

            {/* View Mode Toggle */}
            <ToggleButtonGroup
              value={viewMode}
              exclusive
              onChange={(e, newMode) => newMode && setViewMode(newMode)}
              aria-label="view mode"
              size="small"
            >
              <ToggleButton value="grid">
                <Tooltip title="Grid View">
                  <GridViewIcon />
                </Tooltip>
              </ToggleButton>
              <ToggleButton value="list">
                <Tooltip title="List View">
                  <ListViewIcon />
                </Tooltip>
              </ToggleButton>
            </ToggleButtonGroup>
          </Stack>
        </Box>

        {/* Filters */}
        <Accordion 
          expanded={filtersExpanded} 
          onChange={(e, isExpanded) => setFiltersExpanded(isExpanded)}
          sx={{ mb: 4, backgroundColor: 'background.paper' }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <FilterIcon />
              <Typography variant="h6">
                Advanced Filters
                {(selectedGenres.length > 0 || searchQuery) && (
                  <Chip 
                    label={`${selectedGenres.length + (searchQuery ? 1 : 0)} active`} 
                    size="small" 
                    color="primary" 
                    sx={{ ml: 1 }} 
                  />
                )}
              </Typography>
            </Box>
          </AccordionSummary>
          <AccordionDetails>
            <Grid container spacing={3}>
              {/* Sort By */}
              <Grid item xs={12} md={3}>
                <FormControl fullWidth size="small">
                  <InputLabel>Sort By</InputLabel>
                  <Select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    label="Sort By"
                  >
                    {SORT_OPTIONS.map(option => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              {/* Year Range */}
              <Grid item xs={12} md={3}>
                <Typography gutterBottom>Release Year</Typography>
                <Slider
                  value={yearRange}
                  onChange={(e, newValue) => setYearRange(newValue)}
                  valueLabelDisplay="auto"
                  min={1900}
                  max={new Date().getFullYear()}
                  marks={[
                    { value: 1900, label: '1900' },
                    { value: new Date().getFullYear(), label: 'Now' }
                  ]}
                />
              </Grid>

              {/* Rating Range */}
              <Grid item xs={12} md={3}>
                <Typography gutterBottom>Rating (TMDB)</Typography>
                <Slider
                  value={ratingRange}
                  onChange={(e, newValue) => setRatingRange(newValue)}
                  valueLabelDisplay="auto"
                  min={0}
                  max={10}
                  step={0.1}
                  marks={[
                    { value: 0, label: '0' },
                    { value: 10, label: '10' }
                  ]}
                />
              </Grid>

              {/* Clear Filters */}
              <Grid item xs={12} md={3}>
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<ClearIcon />}
                  onClick={handleClearFilters}
                  sx={{ height: 40 }}
                >
                  Clear All Filters
                </Button>
              </Grid>

              {/* Genres */}
              <Grid item xs={12}>
                <Typography variant="h6" gutterBottom>Genres</Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {currentGenres.map(genre => (
                    <Chip
                      key={genre.id}
                      label={genre.name}
                      onClick={() => handleGenreToggle(genre.id)}
                      color={selectedGenres.includes(genre.id) ? 'primary' : 'default'}
                      variant={selectedGenres.includes(genre.id) ? 'filled' : 'outlined'}
                      clickable
                    />
                  ))}
                </Box>
              </Grid>
            </Grid>
          </AccordionDetails>
        </Accordion>

        {/* Results Info */}
        <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            {loading ? 'Loading...' : `Page ${currentPage} of ${totalPages} • ${items.length} results`}
          </Typography>
          {totalPages > 1 && (
            <Typography variant="body2" color="text.secondary">
              Total: {Math.min(totalPages * 20, 10000)} items
            </Typography>
          )}
        </Box>

        {/* Content Grid */}
        {loading ? (
          renderSkeletons()
        ) : error ? (
          <Alert 
            severity="error" 
            action={
              <Button color="inherit" size="small" onClick={() => fetchContent(currentPage)}>
                Retry
              </Button>
            }
          >
            {error}
          </Alert>
        ) : items.length === 0 ? (
          <Alert severity="info">
            No {contentType === 'movie' ? 'movies' : 'TV shows'} found with the current filters. Try adjusting your search criteria.
          </Alert>
        ) : viewMode === 'grid' ? (
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: 'repeat(2, 1fr)',
                sm: 'repeat(3, 1fr)',
                md: 'repeat(4, 1fr)',
                lg: 'repeat(5, 1fr)',
                xl: 'repeat(6, 1fr)',
              },
              gap: 3,
            }}
          >
            {items.map((item) => (
              <Box key={item.id}>
                <MediaCard
                  media={item}
                  mediaType={contentType}
                  isLarge={false}
                />
              </Box>
            ))}
          </Box>
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {items.map((item) => (
              <Card
                key={item.id}
                sx={{
                  display: 'flex',
                  backgroundColor: 'background.paper',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'scale(1.02)',
                    boxShadow: 4,
                  },
                }}
              >
                {/* Poster Image */}
                <CardMedia
                  component="img"
                  sx={{
                    width: 120,
                    height: 180,
                    objectFit: 'cover',
                    cursor: 'pointer',
                  }}
                  image={getImageUrl(item.poster_path, 'w300')}
                  alt={item.title || item.name}
                  onClick={() => navigate(`/${contentType}/${item.id}`)}
                />
                
                {/* Content */}
                <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <CardContent sx={{ flex: 1, p: 3 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                      <Typography
                        variant="h6"
                        component="h3"
                        sx={{
                          fontWeight: 600,
                          cursor: 'pointer',
                          '&:hover': { color: 'primary.main' },
                        }}
                        onClick={() => navigate(`/${contentType}/${item.id}`)}
                      >
                        {item.title || item.name}
                      </Typography>
                    </Box>
                    
                    <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
                      {item.vote_average > 0 && (
                        <Chip
                          icon={<StarIcon />}
                          label={item.vote_average.toFixed(1)}
                          size="small"
                          color="warning"
                        />
                      )}
                      
                      <Chip
                        label={contentType === 'movie' ? 'Movie' : 'TV Show'}
                        size="small"
                        variant="outlined"
                      />
                      
                      {(item.release_date || item.first_air_date) && (
                        <Chip
                          label={new Date(item.release_date || item.first_air_date).getFullYear()}
                          size="small"
                          variant="outlined"
                        />
                      )}
                    </Stack>
                    
                    {item.overview && (
                      <Typography 
                        variant="body2" 
                        color="text.secondary" 
                        sx={{ 
                          mb: 2,
                          display: '-webkit-box',
                          WebkitLineClamp: 3,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {item.overview}
                      </Typography>
                    )}
                    
                    <Box sx={{ display: 'flex', gap: 1, mt: 'auto' }}>
                      <Button
                        startIcon={<PlayIcon />}
                        variant="contained"
                        size="small"
                        onClick={() => navigate(`/${contentType}/${item.id}`)}
                      >
                        Watch
                      </Button>
                      
                      <Button
                        startIcon={<InfoIcon />}
                        variant="outlined"
                        size="small"
                        onClick={() => navigate(`/${contentType}/${item.id}`)}
                      >
                        Details
                      </Button>
                    </Box>
                  </CardContent>
                </Box>
              </Card>
            ))}
          </Box>
        )}

        {/* Pagination */}
        {totalPages > 1 && !loading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
            <Pagination
              count={totalPages}
              page={currentPage}
              onChange={handlePageChange}
              color="primary"
              size="large"
              showFirstButton
              showLastButton
            />
          </Box>
        )}
      </Container>
    </Box>
  );
}

export default BrowsePage;
