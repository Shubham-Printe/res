import React from "react";
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import theme from './theme/theme';
import ErrorBoundary from "./components/ErrorBoundary";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./contexts/AuthContext";
import LoginPage from "pages/LoginPage";
import HomePage from "pages/HomePage";
import BrowsePage from "pages/BrowsePage";
import SearchPage from "pages/SearchPage";
import MovieDetailPage from "pages/MovieDetailPage";
import ProfilePage from "pages/ProfilePage";
import ManageProfilesPage from "pages/ManageProfilesPage";
import WatchlistPage from "pages/WatchlistPage";
import HistoryPage from "pages/HistoryPage";
import SettingsPage from "pages/SettingsPage";
import HelpPage from "pages/HelpPage";
import NotFoundPage from "pages/NotFoundPage";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div className="app">
        <ErrorBoundary>
          <AuthProvider>
            <Router>
              <Routes>
                {/* Public Route */}
                <Route path="/login" element={<LoginPage />} />
                
                {/* Protected Routes */}
                <Route path="/" element={
                  <ProtectedRoute>
                    <HomePage />
                  </ProtectedRoute>
                } />
                <Route path="/browse" element={
                  <ProtectedRoute>
                    <BrowsePage />
                  </ProtectedRoute>
                } />
                <Route path="/search" element={
                  <ProtectedRoute>
                    <SearchPage />
                  </ProtectedRoute>
                } />
                <Route path="/movie/:id" element={
                  <ProtectedRoute>
                    <MovieDetailPage />
                  </ProtectedRoute>
                } />
                <Route path="/tv/:id" element={
                  <ProtectedRoute>
                    <MovieDetailPage />
                  </ProtectedRoute>
                } />
                <Route path="/profile" element={
                  <ProtectedRoute>
                    <ProfilePage />
                  </ProtectedRoute>
                } />
                <Route path="/manage-profiles" element={
                  <ProtectedRoute>
                    <ManageProfilesPage />
                  </ProtectedRoute>
                } />
                <Route path="/watchlist" element={
                  <ProtectedRoute>
                    <WatchlistPage />
                  </ProtectedRoute>
                } />
                <Route path="/history" element={
                  <ProtectedRoute>
                    <HistoryPage />
                  </ProtectedRoute>
                } />
                <Route path="/settings" element={
                  <ProtectedRoute>
                    <SettingsPage />
                  </ProtectedRoute>
                } />
                <Route path="/help" element={
                  <ProtectedRoute>
                    <HelpPage />
                  </ProtectedRoute>
                } />
                <Route path="*" element={
                  <ProtectedRoute>
                    <NotFoundPage />
                  </ProtectedRoute>
                } />
              </Routes>
            </Router>
          </AuthProvider>
        </ErrorBoundary>
      </div>
    </ThemeProvider>
  );
}

export default App;
