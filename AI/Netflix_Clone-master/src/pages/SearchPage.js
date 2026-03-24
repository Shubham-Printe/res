import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  TextField,
  InputAdornment,
  IconButton,
  Card,
  CardContent,
  Skeleton,
  Alert,
  Pagination,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Button,
  Divider,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Fade,
  Collapse,
} from '@mui/material';
import {
  Search as SearchIcon,
  Clear as ClearIcon,
  Movie as MovieIcon,
  Tv as TvIcon,
  Person as PersonIcon,
  History as HistoryIcon,
  TrendingUp as TrendingIcon,
} from '@mui/icons-material';
import Header from '../ui/Header';
import MediaCard from '../ui/MediaCard';
import { tmdbApi } from '../services/tmdbApi';

const SEARCH_TYPES = [
  { value: 'multi', label: 'All', icon: <SearchIcon /> },
  { value: 'movie', label: 'Movies', icon: <MovieIcon /> },
  { value: 'tv', label: 'TV Shows', icon: <TvIcon /> },
  { value: 'person', label: 'People', icon: <PersonIcon /> },
];

const SORT_OPTIONS = [
  { value: 'popularity.desc', label: 'Most Popular' },
  { value: 'popularity.asc', label: 'Least Popular' },
  { value: 'vote_average.desc', label: 'Highest Rated' },
  { value: 'vote_average.asc', label: 'Lowest Rated' },
  { value: 'release_date.desc', label: 'Newest First' },
  { value: 'release_date.asc', label: 'Oldest First' },
];

function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // Search state
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [searchType, setSearchType] = useState('multi');
  const [sortBy, setSortBy] = useState('popularity.desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  
  // Results state
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  
  // UI state
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);
  const [trendingSearches] = useState([
    'Stranger Things', 'The Batman', 'Squid Game', 'Dune', 'Spider-Man',
    'The Witcher', 'Euphoria', 'Top Gun', 'House of the Dragon', 'Avatar'
  ]);

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  // Save search to recent searches
  const saveToRecentSearches = useCallback((searchQuery) => {
    setRecentSearches(prev => {
      const updated = [searchQuery, ...prev.filter(s => s !== searchQuery)].slice(0, 10);
      localStorage.setItem('recentSearches', JSON.stringify(updated));
      return updated;
    });
  }, []); // No dependencies needed with functional update

  // Perform search
  const performSearch = useCallback(async (searchQuery, type, page = 1) => {
    // Use current searchType if type is not provided
    const actualType = type || searchType;
    if (!searchQuery.trim()) return;
    
    setLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      let response;
      
      switch (actualType) {
        case 'movie':
          response = await tmdbApi.searchMovies(searchQuery, page);
          break;
        case 'tv':
          response = await tmdbApi.searchTVShows(searchQuery, page);
          break;
        case 'person':
          // For now, we'll use multi search and filter people
          response = await tmdbApi.searchMulti(searchQuery, page);
          response.results = response.results.filter(item => item.media_type === 'person');
          break;
        default:
          response = await tmdbApi.searchMulti(searchQuery, page);
      }

      // Sort results if needed (client-side sorting for search results)
      if (response.results && sortBy !== 'popularity.desc') {
        response.results.sort((a, b) => {
          switch (sortBy) {
            case 'popularity.asc':
              return (a.popularity || 0) - (b.popularity || 0);
            case 'vote_average.desc':
              return (b.vote_average || 0) - (a.vote_average || 0);
            case 'vote_average.asc':
              return (a.vote_average || 0) - (b.vote_average || 0);
            case 'release_date.desc':
              return new Date(b.release_date || b.first_air_date || 0) - new Date(a.release_date || a.first_air_date || 0);
            case 'release_date.asc':
              return new Date(a.release_date || a.first_air_date || 0) - new Date(b.release_date || b.first_air_date || 0);
            default:
              return 0;
          }
        });
      }

      setResults(response.results || []);
      setTotalPages(Math.min(response.total_pages || 1, 500));
      setCurrentPage(page);
      
      // Save to recent searches
      saveToRecentSearches(searchQuery);
      
    } catch (err) {
      console.error('Search error:', err);
      setError(err.message || 'Failed to search. Please try again.');
      setResults([]);
    } finally {
      setLoading(false);
      setShowSuggestions(false);
    }
  }, [searchType, sortBy, saveToRecentSearches]);

  // Handle URL search params
  useEffect(() => {
    const searchQuery = searchParams.get('q');
    const type = searchParams.get('type') || 'multi';
    
    if (searchQuery) {
      setQuery(searchQuery);
      setSearchType(type);
      performSearch(searchQuery, type, 1);
    }
  }, [searchParams, performSearch]);

  // Handle search form submission
  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      const trimmedQuery = query.trim();
      setSearchParams({ q: trimmedQuery, type: searchType });
      performSearch(trimmedQuery, searchType, 1);
      setCurrentPage(1);
    }
  };

  // Handle search input changes
  const handleQueryChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    setShowSuggestions(value.length > 0 && !hasSearched);
  };

  // Handle search type change
  const handleSearchTypeChange = (event, newType) => {
    if (newType !== null) {
      setSearchType(newType);
      if (query.trim()) {
        const trimmedQuery = query.trim();
        setSearchParams({ q: trimmedQuery, type: newType });
        performSearch(trimmedQuery, newType, 1);
        setCurrentPage(1);
      }
    }
  };

  // Handle pagination
  const handlePageChange = (event, page) => {
    performSearch(query, searchType, page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle suggestion click
  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion);
    setSearchParams({ q: suggestion, type: searchType });
    performSearch(suggestion, searchType, 1);
    setShowSuggestions(false);
    setCurrentPage(1);
  };

  // Clear search
  const handleClearSearch = () => {
    setQuery('');
    setResults([]);
    setHasSearched(false);
    setError(null);
    setSearchParams({});
    setShowSuggestions(false);
  };

  // Render loading skeletons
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

  // Render search suggestions
  const renderSuggestions = () => (
    <Collapse in={showSuggestions}>
      <Paper
        elevation={8}
        sx={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          zIndex: 1000,
          maxHeight: 400,
          overflow: 'auto',
          mt: 1,
        }}
      >
        {recentSearches.length > 0 && (
          <>
            <Typography variant="subtitle2" sx={{ p: 2, pb: 1, color: 'text.secondary' }}>
              Recent Searches
            </Typography>
            <List dense>
              {recentSearches.slice(0, 5).map((search, index) => (
                <ListItem
                  key={index}
                  button
                  onClick={() => handleSuggestionClick(search)}
                >
                  <ListItemIcon>
                    <HistoryIcon fontSize="small" />
                  </ListItemIcon>
                  <ListItemText primary={search} />
                </ListItem>
              ))}
            </List>
            <Divider />
          </>
        )}
        
        <Typography variant="subtitle2" sx={{ p: 2, pb: 1, color: 'text.secondary' }}>
          Trending Searches
        </Typography>
        <List dense>
          {trendingSearches.slice(0, 5).map((search, index) => (
            <ListItem
              key={index}
              button
              onClick={() => handleSuggestionClick(search)}
            >
              <ListItemIcon>
                <TrendingIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText primary={search} />
            </ListItem>
          ))}
        </List>
      </Paper>
    </Collapse>
  );

  return (
    <Box sx={{ backgroundColor: 'background.default', minHeight: '100vh' }}>
      <Header />
      
      <Container maxWidth="xl" sx={{ pt: 12, pb: 4 }}>
        {/* Page Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h3" component="h1" sx={{ mb: 2, fontWeight: 'bold' }}>
            Search Movies & TV Shows
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Discover your next favorite movie or TV show from millions of titles.
          </Typography>
        </Box>

        {/* Search Form */}
        <Paper elevation={2} sx={{ p: 3, mb: 4 }}>
          <form onSubmit={handleSearch}>
            <Stack spacing={3}>
              {/* Search Input */}
              <Box sx={{ position: 'relative' }}>
                <TextField
                  fullWidth
                  value={query}
                  onChange={handleQueryChange}
                  onFocus={() => setShowSuggestions(query.length > 0 && !hasSearched)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                  placeholder="Search for movies, TV shows, people..."
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon />
                      </InputAdornment>
                    ),
                    endAdornment: query && (
                      <InputAdornment position="end">
                        <IconButton onClick={handleClearSearch} size="small">
                          <ClearIcon />
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={{ fontSize: '1.1rem' }}
                />
                {renderSuggestions()}
              </Box>

              {/* Search Controls */}
              <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} alignItems="center">
                {/* Search Type Toggle */}
                <ToggleButtonGroup
                  value={searchType}
                  exclusive
                  onChange={handleSearchTypeChange}
                  aria-label="search type"
                  size="small"
                >
                  {SEARCH_TYPES.map(type => (
                    <ToggleButton key={type.value} value={type.value}>
                      {type.icon}
                      <Box sx={{ ml: 1, display: { xs: 'none', sm: 'block' } }}>
                        {type.label}
                      </Box>
                    </ToggleButton>
                  ))}
                </ToggleButtonGroup>

                {/* Sort Options */}
                {results.length > 0 && (
                  <FormControl size="small" sx={{ minWidth: 200 }}>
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
                )}

                {/* Search Button */}
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={!query.trim()}
                  sx={{ minWidth: 120 }}
                >
                  Search
                </Button>
              </Stack>
            </Stack>
          </form>
        </Paper>

        {/* Search Results */}
        {loading ? (
          <Box>
            <Typography variant="h5" sx={{ mb: 3 }}>
              Searching...
            </Typography>
            {renderSkeletons()}
          </Box>
        ) : error ? (
          <Alert 
            severity="error" 
            action={
              <Button color="inherit" size="small" onClick={() => performSearch(query, searchType, currentPage)}>
                Retry
              </Button>
            }
          >
            {error}
          </Alert>
        ) : hasSearched ? (
          <Fade in={true}>
            <Box>
              {/* Results Header */}
              <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h5">
                  {results.length > 0 ? (
                    <>Search Results for "{query}" ({results.length} found)</>
                  ) : (
                    <>No results found for "{query}"</>
                  )}
                </Typography>
                {results.length > 0 && (
                  <Chip 
                    label={SEARCH_TYPES.find(t => t.value === searchType)?.label || 'All'} 
                    color="primary" 
                    variant="outlined"
                  />
                )}
              </Box>

              {/* Results Grid */}
              {results.length > 0 ? (
                <>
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
                    {results.map((item) => (
                      <Box key={item.id}>
                        <MediaCard
                          media={item}
                          mediaType={item.media_type || searchType}
                        />
                      </Box>
                    ))}
                  </Box>

                  {/* Pagination */}
                  {totalPages > 1 && (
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
                </>
              ) : (
                <Alert severity="info" sx={{ mt: 2 }}>
                  <Typography variant="h6" gutterBottom>
                    No results found
                  </Typography>
                  <Typography variant="body2">
                    Try searching with different keywords or check your spelling.
                  </Typography>
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Popular searches:
                    </Typography>
                    <Stack direction="row" spacing={1} flexWrap="wrap">
                      {trendingSearches.slice(0, 5).map((search, index) => (
                        <Chip
                          key={index}
                          label={search}
                          onClick={() => handleSuggestionClick(search)}
                          clickable
                          size="small"
                        />
                      ))}
                    </Stack>
                  </Box>
                </Alert>
              )}
            </Box>
          </Fade>
        ) : (
          /* Welcome State */
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <SearchIcon sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h4" gutterBottom>
              Start Your Search
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
              Enter a movie title, TV show, or actor name to begin exploring.
            </Typography>
            
            {/* Trending Searches */}
            <Box sx={{ maxWidth: 600, mx: 'auto' }}>
              <Typography variant="h6" gutterBottom>
                Trending Searches
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" justifyContent="center">
                {trendingSearches.map((search, index) => (
                  <Chip
                    key={index}
                    label={search}
                    onClick={() => handleSuggestionClick(search)}
                    clickable
                    sx={{ m: 0.5 }}
                  />
                ))}
              </Stack>
            </Box>
          </Box>
        )}
      </Container>
    </Box>
  );
}

export default SearchPage;