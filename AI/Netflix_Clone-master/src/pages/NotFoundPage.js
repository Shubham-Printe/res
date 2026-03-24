import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../ui/Header';

function NotFoundPage() {
  return (
    <div className="not-found-page">
      <Header />
      
      <div className="not-found__content">
        <div className="not-found__container">
          <h1 className="not-found__title">404</h1>
          <h2 className="not-found__subtitle">Page Not Found</h2>
          <p className="not-found__message">
            Sorry, the page you're looking for doesn't exist or has been moved.
          </p>
          
          <div className="not-found__actions">
            <Link to="/" className="btn btn--primary">
              Go Home
            </Link>
            <button 
              onClick={() => window.history.back()} 
              className="btn btn--secondary"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NotFoundPage; 