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
  LinearProgress,
  Tooltip,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Search as SearchIcon,
  Sort as SortIcon,
  GridView as GridViewIcon,
  ViewList as ListViewIcon,
  Delete as DeleteIcon,
  PlayArrow as PlayIcon,
  History as HistoryIcon,
  AccessTime as TimeIcon,
  Clear as ClearIcon,
} from '@mui/icons-material';
import Header from '../ui/Header';
import MediaCard from '../ui/MediaCard';
import { useAuth } from '../contexts/AuthContext';

function HistoryPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('recent');
  const [filterBy, setFilterBy] = useState('all');
  const [sortAnchor, setSortAnchor] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // Mock history if empty for demo purposes
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const userHistory = user?.profile?.history || [];
    
    // If empty, add some demo items for showcase
    if (userHistory.length === 0) {
      const demoHistory = [
        {
          id: 550,
          title: 'Fight Club',
          media_type: 'movie',
          poster_path: '/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg',
          vote_average: 8.4,
          release_date: '1999-10-15',
          watchedAt: '2024-01-20T14:30:00Z',
          watchProgress: 100,
          duration: 139,
          lastPosition: 139,
        },
        {
          id: 13,
          title: 'Forrest Gump',
          media_type: 'movie',
          poster_path: '/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg',
          vote_average: 8.5,
          release_date: '1994-07-06',
          watchedAt: '2024-01-19T20:15:00Z',
          watchProgress: 75,
          duration: 142,
          lastPosition: 107,
        },
        {
          id: 1396,
          name: 'Breaking Bad',
          media_type: 'tv',
          poster_path: '/ggFHVNu6YYI5L9pCfOacjizRGt.jpg',
          vote_average: 9.5,
          first_air_date: '2008-01-20',
          watchedAt: '2024-01-18T19:45:00Z',
          watchProgress: 45,
          duration: 47,
          lastPosition: 21,
          episode: 'S01E01',
        },
        {
          id: 94605,
          name: 'Arcane',
          media_type: 'tv',
          poster_path: '/fqldf2t8ztc9aiwn3k6mlX3tvRT.jpg',
          vote_average: 8.9,
          first_air_date: '2021-11-06',
          watchedAt: '2024-01-17T21:20:00Z',
          watchProgress: 100,
          duration: 41,
          lastPosition: 41,
          episode: 'S01E03',
        },
        {
          id: 299536,
          title: 'Avengers: Infinity War',
          media_type: 'movie',
          poster_path: '/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg',
          vote_average: 8.3,
          release_date: '2018-04-25',
          watchedAt: '2024-01-16T16:10:00Z',
          watchProgress: 30,
          duration: 149,
          lastPosition: 45,
        },
      ];
      setHistory(demoHistory);
    } else {
      setHistory(userHistory);
    }
  }, [user]);

  // Filter and sort history
  const filteredHistory = history.filter(item => {
    const matchesSearch = item.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.name?.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (filterBy === 'all') return matchesSearch;
    if (filterBy === 'completed') return matchesSearch && item.watchProgress === 100;
    if (filterBy === 'inProgress') return matchesSearch && item.watchProgress > 0 && item.watchProgress < 100;
    return matchesSearch && item.media_type === filterBy;
  });

  const sortedHistory = [...filteredHistory].sort((a, b) => {
    switch (sortBy) {
      case 'recent':
        return new Date(b.watchedAt) - new Date(a.watchedAt);
      case 'title':
        return (a.title || a.name).localeCompare(b.title || b.name);
      case 'progress':
        return b.watchProgress - a.watchProgress;
      default:
        return 0;
    }
  });

  // Pagination
  const totalPages = Math.ceil(sortedHistory.length / itemsPerPage);
  const currentItems = sortedHistory.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);
    
    if (diffInHours < 24) {
      return `${Math.floor(diffInHours)} hours ago`;
    } else if (diffInHours < 168) {
      return `${Math.floor(diffInHours / 24)} days ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  const handleRemoveFromHistory = (itemId) => {
    setHistory(history.filter(item => item.id !== itemId));
  };

  const handleSortChange = (newSortBy) => {
    setSortBy(newSortBy);
    setSortAnchor(null);
  };

  if (history.length === 0) {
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
            <HistoryIcon sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 2 }}>
              No Watch History
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
              Your viewing history will appear here as you watch content
            </Typography>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/')}
            >
              Start Watching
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
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
            <Typography variant="h3" component="h1" sx={{ fontWeight: 'bold' }}>
              Watch History
            </Typography>
            
            <Button
              startIcon={<ClearIcon />}
              onClick={handleClearHistory}
              variant="outlined"
              color="error"
            >
              Clear All History
            </Button>
          </Box>
          
          <Typography variant="body1" color="text.secondary">
            {history.length} item{history.length !== 1 ? 's' : ''} in your viewing history
          </Typography>
        </Box>

        {/* Controls */}
        <Box sx={{ mb: 4 }}>
          <Grid container spacing={2} alignItems="center">
            {/* Search */}
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder="Search your history..."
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
                  onClick={(e) => setFilterBy(filterBy === 'all' ? 'completed' : filterBy === 'completed' ? 'inProgress' : 'all')}
                  variant="outlined"
                >
                  {filterBy === 'all' ? 'All' : filterBy === 'completed' ? 'Completed' : 'In Progress'}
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
        {filteredHistory.length === 0 ? (
          <Alert severity="info" sx={{ mb: 4 }}>
            No items match your search criteria
          </Alert>
        ) : (
          <>
            {/* Grid/List View */}
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: viewMode === 'grid' ? {
                  xs: 'repeat(2, 1fr)',
                  sm: 'repeat(3, 1fr)',
                  md: 'repeat(4, 1fr)',
                  lg: 'repeat(5, 1fr)',
                  xl: 'repeat(6, 1fr)',
                } : '1fr',
                gap: 3,
                mb: 4,
              }}
            >
              {currentItems.map((item) => (
                <Box key={`${item.id}-${item.watchedAt}`} sx={{ position: 'relative' }}>
                  {viewMode === 'list' ? (
                    <Card
                      sx={{
                        display: 'flex',
                        backgroundColor: 'background.paper',
                        '&:hover': {
                          backgroundColor: 'action.hover',
                        },
                      }}
                    >
                      <CardMedia
                        component="img"
                        sx={{ width: 120, height: 180, objectFit: 'cover' }}
                        image={`https://image.tmdb.org/t/p/w300${item.poster_path}`}
                        alt={item.title || item.name}
                      />
                      <CardContent sx={{ flex: 1, p: 2 }}>
                        <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                          {item.title || item.name}
                          {item.episode && (
                            <Chip
                              label={item.episode}
                              size="small"
                              sx={{ ml: 1 }}
                            />
                          )}
                        </Typography>
                        
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                          Watched {formatDate(item.watchedAt)}
                        </Typography>
                        
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                          <TimeIcon sx={{ fontSize: 16, mr: 0.5 }} />
                          <Typography variant="body2" color="text.secondary">
                            {formatDuration(item.lastPosition)} / {formatDuration(item.duration)}
                          </Typography>
                        </Box>
                        
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                          <LinearProgress
                            variant="determinate"
                            value={item.watchProgress}
                            sx={{ flex: 1, mr: 1, height: 4, borderRadius: 2 }}
                          />
                          <Typography variant="caption" color="text.secondary">
                            {item.watchProgress}%
                          </Typography>
                        </Box>
                        
                        <Stack direction="row" spacing={1}>
                          <Button
                            size="small"
                            startIcon={<PlayIcon />}
                            variant="contained"
                            onClick={() => navigate(`/${item.media_type}/${item.id}`)}
                          >
                            {item.watchProgress === 100 ? 'Watch Again' : 'Continue'}
                          </Button>
                          <Tooltip title="Remove from history">
                            <IconButton
                              size="small"
                              onClick={() => handleRemoveFromHistory(item.id)}
                              color="error"
                            >
                              <DeleteIcon />
                            </IconButton>
                          </Tooltip>
                        </Stack>
                      </CardContent>
                    </Card>
                  ) : (
                    <>
                      <MediaCard
                        media={item}
                        mediaType={item.media_type}
                      />
                      
                      {/* Progress Overlay */}
                      <Box
                        sx={{
                          position: 'absolute',
                          bottom: 0,
                          left: 0,
                          right: 0,
                          background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
                          p: 1,
                        }}
                      >
                        <LinearProgress
                          variant="determinate"
                          value={item.watchProgress}
                          sx={{ mb: 0.5, height: 3, borderRadius: 2 }}
                        />
                        <Typography variant="caption" color="white">
                          {item.watchProgress}% complete
                        </Typography>
                      </Box>
                      
                      {/* Remove Button */}
                      <IconButton
                        onClick={() => handleRemoveFromHistory(item.id)}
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
                    </>
                  )}
                </Box>
              ))}
            </Box>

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
          <MenuItem onClick={() => handleSortChange('recent')}>
            Recently Watched
          </MenuItem>
          <MenuItem onClick={() => handleSortChange('title')}>
            Title (A-Z)
          </MenuItem>
          <MenuItem onClick={() => handleSortChange('progress')}>
            Progress (High to Low)
          </MenuItem>
        </Menu>
      </Container>
    </Box>
  );
}

export default HistoryPage;
