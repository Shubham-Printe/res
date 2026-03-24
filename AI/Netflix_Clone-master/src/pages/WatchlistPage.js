import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardMedia,
  CardContent,
  IconButton,
  Chip,
  TextField,
  InputAdornment,
  ToggleButton,
  ToggleButtonGroup,
  Menu,
  MenuItem,
  Alert,
  Stack,
  Pagination,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Search as SearchIcon,
  FilterList as FilterIcon,
  Sort as SortIcon,
  GridView as GridViewIcon,
  ViewList as ListViewIcon,
  Delete as DeleteIcon,
  PlayArrow as PlayIcon,
  Info as InfoIcon,
  Star as StarIcon,
} from '@mui/icons-material';
import Header from '../ui/Header';
import MediaCard from '../ui/MediaCard';
import { useAuth } from '../contexts/AuthContext';
import { getImageUrl } from '../services/tmdbApi';

function WatchlistPage() {
  const { user, removeFromWatchlist } = useAuth();
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('dateAdded');
  const [filterBy, setFilterBy] = useState('all');
  const [sortAnchor, setSortAnchor] = useState(null);
  const [filterAnchor, setFilterAnchor] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // Mock watchlist if empty for demo purposes
  const [watchlist, setWatchlist] = useState([]);

  useEffect(() => {
    const userWatchlist = user?.profile?.watchlist || [];
    
    // If empty, add some demo items for showcase
    if (userWatchlist.length === 0) {
      const demoWatchlist = [
        {
          id: 550,
          title: 'Fight Club',
          media_type: 'movie',
          poster_path: '/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg',
          vote_average: 8.4,
          release_date: '1999-10-15',
          dateAdded: '2024-01-15',
          genre_ids: [18, 53],
        },
        {
          id: 13,
          title: 'Forrest Gump',
          media_type: 'movie',
          poster_path: '/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg',
          vote_average: 8.5,
          release_date: '1994-07-06',
          dateAdded: '2024-01-10',
          genre_ids: [18, 35],
        },
        {
          id: 1396,
          name: 'Breaking Bad',
          media_type: 'tv',
          poster_path: '/ggFHVNu6YYI5L9pCfOacjizRGt.jpg',
          vote_average: 9.5,
          first_air_date: '2008-01-20',
          dateAdded: '2024-01-12',
          genre_ids: [18, 80],
        },
      ];
      setWatchlist(demoWatchlist);
    } else {
      setWatchlist(userWatchlist);
    }
  }, [user]);

  // Filter and sort watchlist
  const filteredWatchlist = watchlist.filter(item => {
    const matchesSearch = item.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.name?.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (filterBy === 'all') return matchesSearch;
    return matchesSearch && item.media_type === filterBy;
  });

  const sortedWatchlist = [...filteredWatchlist].sort((a, b) => {
    switch (sortBy) {
      case 'dateAdded':
        return new Date(b.dateAdded) - new Date(a.dateAdded);
      case 'title':
        return (a.title || a.name).localeCompare(b.title || b.name);
      case 'rating':
        return b.vote_average - a.vote_average;
      case 'year':
        const yearA = new Date(a.release_date || a.first_air_date).getFullYear();
        const yearB = new Date(b.release_date || b.first_air_date).getFullYear();
        return yearB - yearA;
      default:
        return 0;
    }
  });

  // Pagination
  const totalPages = Math.ceil(sortedWatchlist.length / itemsPerPage);
  const currentItems = sortedWatchlist.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleRemoveFromWatchlist = (itemId) => {
    removeFromWatchlist(itemId);
    setWatchlist(watchlist.filter(item => item.id !== itemId));
  };

  const handleSortChange = (newSortBy) => {
    setSortBy(newSortBy);
    setSortAnchor(null);
  };

  const handleFilterChange = (newFilterBy) => {
    setFilterBy(newFilterBy);
    setFilterAnchor(null);
    setCurrentPage(1);
  };

  if (watchlist.length === 0) {
    return (
      <Box sx={{ backgroundColor: 'background.default', minHeight: '100vh' }}>
        <Header />
        <Container maxWidth="lg" sx={{ pt: 16, pb: 4 }}>
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate(-1)}
            sx={{ mb: 2 }}
          >
            Back
          </Button>
          
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 2 }}>
              Your Watchlist is Empty
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
              Start adding movies and TV shows to your watchlist to see them here
            </Typography>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/')}
            >
              Browse Content
            </Button>
          </Box>
        </Container>
      </Box>
    );
  }

  return (
    <Box sx={{ backgroundColor: 'background.default', minHeight: '100vh' }}>
      <Header />
      
      <Container maxWidth="xl" sx={{ pt: 16, pb: 4 }}>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate(-1)}
            sx={{ mb: 2 }}
          >
            Back
          </Button>
          
          <Typography variant="h3" component="h1" sx={{ fontWeight: 'bold', mb: 1 }}>
            My Watchlist
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {watchlist.length} item{watchlist.length !== 1 ? 's' : ''} saved for later
          </Typography>
        </Box>

        {/* Controls */}
        <Box sx={{ mb: 4 }}>
          <Grid container spacing={2} alignItems="center">
            {/* Search */}
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder="Search your watchlist..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            {/* Filters and Sort */}
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={1}>
                <Button
                  startIcon={<FilterIcon />}
                  onClick={(e) => setFilterAnchor(e.currentTarget)}
                  variant="outlined"
                >
                  Filter: {filterBy === 'all' ? 'All' : filterBy === 'movie' ? 'Movies' : 'TV Shows'}
                </Button>
                
                <Button
                  startIcon={<SortIcon />}
                  onClick={(e) => setSortAnchor(e.currentTarget)}
                  variant="outlined"
                >
                  Sort
                </Button>
              </Stack>
            </Grid>

            {/* View Mode */}
            <Grid item xs={12} md={4}>
              <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                <ToggleButtonGroup
                  value={viewMode}
                  exclusive
                  onChange={(e, newMode) => newMode && setViewMode(newMode)}
                  size="small"
                >
                  <ToggleButton value="grid">
                    <GridViewIcon />
                  </ToggleButton>
                  <ToggleButton value="list">
                    <ListViewIcon />
                  </ToggleButton>
                </ToggleButtonGroup>
              </Box>
            </Grid>
          </Grid>
        </Box>

        {/* Results */}
        {filteredWatchlist.length === 0 ? (
          <Alert severity="info" sx={{ mb: 4 }}>
            No items match your search criteria
          </Alert>
        ) : (
          <>
            {/* Grid/List View */}
            {viewMode === 'grid' ? (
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
                  mb: 4,
                }}
              >
                {currentItems.map((item) => (
                  <Box key={item.id} sx={{ position: 'relative' }}>
                    <MediaCard
                      media={item}
                      mediaType={item.media_type}
                      isLarge={false}
                    />
                    
                    {/* Remove from Watchlist Button */}
                    <IconButton
                      onClick={() => handleRemoveFromWatchlist(item.id)}
                      sx={{
                        position: 'absolute',
                        top: 8,
                        right: 8,
                        backgroundColor: 'rgba(0, 0, 0, 0.7)',
                        color: 'error.main',
                        zIndex: 2,
                        '&:hover': {
                          backgroundColor: 'rgba(0, 0, 0, 0.9)',
                        },
                      }}
                      size="small"
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                ))}
              </Box>
            ) : (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 4 }}>
                {currentItems.map((item) => (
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
                      onClick={() => navigate(`/${item.media_type}/${item.id}`)}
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
                            onClick={() => navigate(`/${item.media_type}/${item.id}`)}
                          >
                            {item.title || item.name}
                          </Typography>
                          
                          <IconButton
                            onClick={() => handleRemoveFromWatchlist(item.id)}
                            sx={{
                              color: 'error.main',
                              '&:hover': {
                                backgroundColor: 'error.main',
                                color: 'white',
                              },
                            }}
                          >
                            <DeleteIcon />
                          </IconButton>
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
                            label={item.media_type === 'movie' ? 'Movie' : 'TV Show'}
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
                        
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                          Added on {new Date(item.dateAdded).toLocaleDateString()}
                        </Typography>
                        
                        <Box sx={{ display: 'flex', gap: 1, mt: 'auto' }}>
                          <Button
                            startIcon={<PlayIcon />}
                            variant="contained"
                            size="small"
                            onClick={() => navigate(`/${item.media_type}/${item.id}`)}
                          >
                            Watch
                          </Button>
                          
                          <Button
                            startIcon={<InfoIcon />}
                            variant="outlined"
                            size="small"
                            onClick={() => navigate(`/${item.media_type}/${item.id}`)}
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
            {totalPages > 1 && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                <Pagination
                  count={totalPages}
                  page={currentPage}
                  onChange={(e, page) => setCurrentPage(page)}
                  color="primary"
                  size="large"
                />
              </Box>
            )}
          </>
        )}

        {/* Sort Menu */}
        <Menu
          anchorEl={sortAnchor}
          open={Boolean(sortAnchor)}
          onClose={() => setSortAnchor(null)}
        >
          <MenuItem onClick={() => handleSortChange('dateAdded')}>
            Date Added (Newest)
          </MenuItem>
          <MenuItem onClick={() => handleSortChange('title')}>
            Title (A-Z)
          </MenuItem>
          <MenuItem onClick={() => handleSortChange('rating')}>
            Rating (High to Low)
          </MenuItem>
          <MenuItem onClick={() => handleSortChange('year')}>
            Year (Newest)
          </MenuItem>
        </Menu>

        {/* Filter Menu */}
        <Menu
          anchorEl={filterAnchor}
          open={Boolean(filterAnchor)}
          onClose={() => setFilterAnchor(null)}
        >
          <MenuItem onClick={() => handleFilterChange('all')}>
            All Content
          </MenuItem>
          <MenuItem onClick={() => handleFilterChange('movie')}>
            Movies Only
          </MenuItem>
          <MenuItem onClick={() => handleFilterChange('tv')}>
            TV Shows Only
          </MenuItem>
        </Menu>
      </Container>
    </Box>
  );
}

export default WatchlistPage;
