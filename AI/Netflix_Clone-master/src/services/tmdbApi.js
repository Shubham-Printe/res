import axios from 'axios';

// TMDB API Configuration
const BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = process.env.REACT_APP_TMDB_API_KEY;
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

// Validate API key
if (!API_KEY || API_KEY === 'your_tmdb_api_key_here') {
  console.error('🚨 TMDB API key not configured properly!');
  console.error('📝 Please check your .env file and ensure REACT_APP_TMDB_API_KEY is set correctly.');
}

// Create axios instance with default configuration
const tmdbAxios = axios.create({
  baseURL: BASE_URL,
  timeout: 10000, // 10 seconds timeout
  params: {
    api_key: API_KEY,
  },
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging
tmdbAxios.interceptors.request.use(
  (config) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`📡 TMDB API Request: ${config.method?.toUpperCase()} ${config.url}`);
    }
    return config;
  },
  (error) => {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
tmdbAxios.interceptors.response.use(
  (response) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`✅ TMDB API Response: ${response.status} ${response.config.url}`);
    }
    return response;
  },
  (error) => {
    console.error('❌ TMDB API Error:', error.response?.data || error.message);
    
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response;
      
      switch (status) {
        case 401:
          throw new Error('Invalid API key. Please check your TMDB API configuration.');
        case 404:
          throw new Error('The requested resource was not found.');
        case 429:
          throw new Error('Rate limit exceeded. Please try again later.');
        case 500:
          throw new Error('TMDB server error. Please try again later.');
        default:
          throw new Error(data?.status_message || `API Error: ${status}`);
      }
    } else if (error.request) {
      // Network error
      throw new Error('Network error. Please check your internet connection.');
    } else {
      // Other error
      throw new Error('An unexpected error occurred.');
    }
  }
);

// Helper function to get image URL
export const getImageUrl = (path, size = 'w500') => {
  if (!path) return null;
  return `${IMAGE_BASE_URL}/${size}${path}`;
};

// Helper function to get backdrop URL
export const getBackdropUrl = (path, size = 'w1280') => {
  if (!path) return null;
  return `${IMAGE_BASE_URL}/${size}${path}`;
};

// API Methods
export const tmdbApi = {
  // Movies
  getPopularMovies: async (page = 1) => {
    const response = await tmdbAxios.get('/movie/popular', { params: { page } });
    return response.data;
  },

  getTrendingMovies: async (timeWindow = 'week') => {
    const response = await tmdbAxios.get(`/trending/movie/${timeWindow}`);
    return response.data;
  },

  getTopRatedMovies: async (page = 1) => {
    const response = await tmdbAxios.get('/movie/top_rated', { params: { page } });
    return response.data;
  },

  getUpcomingMovies: async (page = 1) => {
    const response = await tmdbAxios.get('/movie/upcoming', { params: { page } });
    return response.data;
  },

  getNowPlayingMovies: async (page = 1) => {
    const response = await tmdbAxios.get('/movie/now_playing', { params: { page } });
    return response.data;
  },

  getMovieDetails: async (movieId) => {
    const response = await tmdbAxios.get(`/movie/${movieId}`, {
      params: {
        append_to_response: 'videos,credits,similar,recommendations'
      }
    });
    return response.data;
  },

  // TV Shows
  getPopularTVShows: async (page = 1) => {
    const response = await tmdbAxios.get('/tv/popular', { params: { page } });
    return response.data;
  },

  getTrendingTVShows: async (timeWindow = 'week') => {
    const response = await tmdbAxios.get(`/trending/tv/${timeWindow}`);
    return response.data;
  },

  getTopRatedTVShows: async (page = 1) => {
    const response = await tmdbAxios.get('/tv/top_rated', { params: { page } });
    return response.data;
  },

  getOnTheAirTVShows: async (page = 1) => {
    const response = await tmdbAxios.get('/tv/on_the_air', { params: { page } });
    return response.data;
  },

  getAiringTodayTVShows: async (page = 1) => {
    const response = await tmdbAxios.get('/tv/airing_today', { params: { page } });
    return response.data;
  },

  getTVShowDetails: async (tvId) => {
    const response = await tmdbAxios.get(`/tv/${tvId}`, {
      params: {
        append_to_response: 'videos,credits,similar,recommendations'
      }
    });
    return response.data;
  },

  // Mixed Content
  getTrendingAll: async (timeWindow = 'week') => {
    const response = await tmdbAxios.get(`/trending/all/${timeWindow}`);
    return response.data;
  },

  // Search
  searchMulti: async (query, page = 1) => {
    const response = await tmdbAxios.get('/search/multi', {
      params: { query, page }
    });
    return response.data;
  },

  searchMovies: async (query, page = 1) => {
    const response = await tmdbAxios.get('/search/movie', {
      params: { query, page }
    });
    return response.data;
  },

  searchTVShows: async (query, page = 1) => {
    const response = await tmdbAxios.get('/search/tv', {
      params: { query, page }
    });
    return response.data;
  },

  // Genres
  getMovieGenres: async () => {
    const response = await tmdbAxios.get('/genre/movie/list');
    return response.data;
  },

  getTVGenres: async () => {
    const response = await tmdbAxios.get('/genre/tv/list');
    return response.data;
  },

  // Discover
  discoverMovies: async (params = {}) => {
    const response = await tmdbAxios.get('/discover/movie', { params });
    return response.data;
  },

  discoverTVShows: async (params = {}) => {
    const response = await tmdbAxios.get('/discover/tv', { params });
    return response.data;
  },

  // Netflix Originals (approximation using discover with Netflix as network)
  getNetflixOriginals: async () => {
    const response = await tmdbAxios.get('/discover/tv', {
      params: {
        with_networks: 213, // Netflix network ID
        sort_by: 'popularity.desc'
      }
    });
    return response.data;
  },

  // Action Movies
  getActionMovies: async () => {
    const response = await tmdbAxios.get('/discover/movie', {
      params: {
        with_genres: 28, // Action genre ID
        sort_by: 'popularity.desc'
      }
    });
    return response.data;
  },

  // Comedy Movies
  getComedyMovies: async () => {
    const response = await tmdbAxios.get('/discover/movie', {
      params: {
        with_genres: 35, // Comedy genre ID
        sort_by: 'popularity.desc'
      }
    });
    return response.data;
  },

  // Horror Movies
  getHorrorMovies: async () => {
    const response = await tmdbAxios.get('/discover/movie', {
      params: {
        with_genres: 27, // Horror genre ID
        sort_by: 'popularity.desc'
      }
    });
    return response.data;
  },


  // Documentaries
  getDocumentaries: async () => {
    const response = await tmdbAxios.get('/discover/movie', {
      params: {
        with_genres: 99, // Documentary genre ID
        sort_by: 'popularity.desc'
      }
    });
    return response.data;
  },

  // Videos/Trailers
  getMovieVideos: async (movieId) => {
    const response = await tmdbAxios.get(`/movie/${movieId}/videos`);
    return response.data;
  },

  getTVShowVideos: async (tvId) => {
    const response = await tmdbAxios.get(`/tv/${tvId}/videos`);
    return response.data;
  },

  getMediaVideos: async (mediaType, mediaId) => {
    const response = await tmdbAxios.get(`/${mediaType}/${mediaId}/videos`);
    return response.data;
  },
};

export default tmdbApi;
