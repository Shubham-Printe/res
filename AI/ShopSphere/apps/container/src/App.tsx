import React, { lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, CssBaseline, Container } from '@mui/material';
import { theme } from '@shopsphere/shared';
import Header from './components/Header';
import MicroFrontendWrapper from './components/MicroFrontendWrapper';
import CartFallback from './components/CartFallback';
import CheckoutFallback from './components/CheckoutFallback';
import ErrorBoundary from './components/ErrorBoundary';
import AuthenticatedRedirect from './components/AuthenticatedRedirect';

// Lazy load micro-frontend components
const ProductList = lazy(() => import('productCatalog/ProductList'));
const CartPage = lazy(() => import('cart/CartPage'));
const CheckoutPage = lazy(() => import('checkout/CheckoutPage'));
const AuthAppMinimal = lazy(() => import('auth/AuthAppMinimal'));
const ProtectedRoute = lazy(() => import('auth/ProtectedRoute'));

// Profile components
const ProfileAppMinimal = lazy(() => import('profile/ProfileAppMinimal'));
const UserProfile = lazy(() => import('profile/UserProfile'));
const ProfileEdit = lazy(() => import('profile/ProfileEdit'));
const ProfileSettings = lazy(() => import('profile/ProfileSettings'));

// Auth components
const AuthProvider = lazy(() => import('auth/AuthProvider'));

// Profile components
const ProfileProvider = lazy(() => import('profile/ProfileProvider'));

// Orders components
const OrdersList = lazy(() => import('orders/OrdersList'));
const OrderDetails = lazy(() => import('orders/OrderDetails'));

const App: React.FC = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Header />
        <Container maxWidth="xl" sx={{ mt: 3, mb: 3 }}>
          <Routes>
            <Route
              path="/"
              element={
                <MicroFrontendWrapper name="Product Catalog">
                  <ProductList />
                </MicroFrontendWrapper>
              }
            />
            <Route
              path="/products/*"
              element={
                <MicroFrontendWrapper name="Product Catalog">
                  <ProductList />
                </MicroFrontendWrapper>
              }
            />
            <Route
              path="/cart"
              element={
                <ErrorBoundary fallback={<CartFallback />}>
                  <MicroFrontendWrapper name="Cart">
                    <CartPage />
                  </MicroFrontendWrapper>
                </ErrorBoundary>
              }
            />
            <Route
              path="/checkout"
              element={
                <ErrorBoundary fallback={<CheckoutFallback />}>
                  <MicroFrontendWrapper name="Checkout">
                    <AuthProvider>
                      <ProtectedRoute>
                        <CheckoutPage />
                      </ProtectedRoute>
                    </AuthProvider>
                  </MicroFrontendWrapper>
                </ErrorBoundary>
              }
            />
            <Route
              path="/login"
              element={
                <AuthenticatedRedirect redirectTo="/">
                  <MicroFrontendWrapper name="Authentication">
                    <AuthProvider>
                      <AuthAppMinimal />
                    </AuthProvider>
                  </MicroFrontendWrapper>
                </AuthenticatedRedirect>
              }
            />
            <Route
              path="/profile"
              element={
                <ErrorBoundary fallback={<div>Profile service unavailable</div>}>
                  <MicroFrontendWrapper name="User Profile">
                    <AuthProvider>
                      <ProtectedRoute>
                        <ProfileProvider>
                          <UserProfile />
                        </ProfileProvider>
                      </ProtectedRoute>
                    </AuthProvider>
                  </MicroFrontendWrapper>
                </ErrorBoundary>
              }
            />
            <Route
              path="/profile/edit"
              element={
                <ErrorBoundary fallback={<div>Profile service unavailable</div>}>
                  <MicroFrontendWrapper name="Profile Edit">
                    <AuthProvider>
                      <ProtectedRoute>
                        <ProfileProvider>
                          <ProfileEdit />
                        </ProfileProvider>
                      </ProtectedRoute>
                    </AuthProvider>
                  </MicroFrontendWrapper>
                </ErrorBoundary>
              }
            />
            <Route
              path="/profile/settings"
              element={
                <ErrorBoundary fallback={<div>Profile service unavailable</div>}>
                  <MicroFrontendWrapper name="Profile Settings">
                    <AuthProvider>
                      <ProtectedRoute>
                        <ProfileProvider>
                          <ProfileSettings />
                        </ProfileProvider>
                      </ProtectedRoute>
                    </AuthProvider>
                  </MicroFrontendWrapper>
                </ErrorBoundary>
              }
            />
            <Route
              path="/orders"
              element={
                <ErrorBoundary fallback={<div>Orders service unavailable</div>}>
                  <MicroFrontendWrapper name="Orders">
                    <AuthProvider>
                      <ProtectedRoute>
                        <OrdersList />
                      </ProtectedRoute>
                    </AuthProvider>
                  </MicroFrontendWrapper>
                </ErrorBoundary>
              }
            />
            <Route
              path="/orders/:orderId"
              element={
                <ErrorBoundary fallback={<div>Orders service unavailable</div>}>
                  <MicroFrontendWrapper name="Order Details">
                    <AuthProvider>
                      <ProtectedRoute>
                        <OrderDetails />
                      </ProtectedRoute>
                    </AuthProvider>
                  </MicroFrontendWrapper>
                </ErrorBoundary>
              }
            />
          </Routes>
        </Container>
      </Router>
    </ThemeProvider>
  );
};

export default App;
