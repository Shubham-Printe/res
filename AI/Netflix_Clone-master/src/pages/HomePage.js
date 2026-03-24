import React from "react";
import { Box, Container } from '@mui/material';
import Header from "../ui/Header";
import Banner from "../ui/Banner";
import MediaSlider from '../ui/MediaSlider';

function HomeScreen() {
  return (
    <Box sx={{ backgroundColor: 'background.default', minHeight: '100vh' }}>
      <Header />
      <Banner />
      <Container maxWidth="xl" sx={{ pt: 12, pb: 4 }}>
        {/* Netflix Originals - Large Cards */}
        <MediaSlider
          title='NETFLIX ORIGINALS'
          apiMethod='getNetflixOriginals'
          isLarge
        />
        
        {/* Trending Now */}
        <MediaSlider
          title='Trending Now'
          apiMethod='getTrendingAll'
        />
        
        {/* Popular Movies */}
        <MediaSlider
          title='Popular Movies'
          apiMethod='getPopularMovies'
        />
        
        {/* Top Rated Movies */}
        <MediaSlider
          title='Top Rated Movies'
          apiMethod='getTopRatedMovies'
        />
        
        {/* Upcoming Movies */}
        <MediaSlider
          title='Upcoming Movies'
          apiMethod='getUpcomingMovies'
        />
        
        {/* Now Playing Movies */}
        <MediaSlider
          title='Now Playing'
          apiMethod='getNowPlayingMovies'
        />
        
        {/* Popular TV Shows */}
        <MediaSlider
          title='Popular TV Shows'
          apiMethod='getPopularTVShows'
        />
        
        {/* Top Rated TV Shows */}
        <MediaSlider
          title='Top Rated TV Shows'
          apiMethod='getTopRatedTVShows'
        />
        
        {/* On The Air TV Shows */}
        <MediaSlider
          title='On The Air'
          apiMethod='getOnTheAirTVShows'
        />
        
        {/* Airing Today TV Shows */}
        <MediaSlider
          title='Airing Today'
          apiMethod='getAiringTodayTVShows'
        />
        
        {/* Action Movies */}
        <MediaSlider
          title='Action Movies'
          apiMethod='getActionMovies'
        />
        
        {/* Comedy Movies */}
        <MediaSlider
          title='Comedy Movies'
          apiMethod='getComedyMovies'
        />
        
        {/* Horror Movies */}
        <MediaSlider
          title='Horror Movies'
          apiMethod='getHorrorMovies'
        />
        
        {/* Documentaries */}
        <MediaSlider
          title='Documentaries'
          apiMethod='getDocumentaries'
        />
      </Container>
    </Box>
  );
}

export default HomeScreen;