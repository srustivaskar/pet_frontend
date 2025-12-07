import './App.css';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import PetProfile from './pages/PetProfile';
import Subscription from './pages/Subscription';
import Service from './pages/Service';
import BookNow from './pages/BookNow';
import Login from './pages/Login';
import BookList from './pages/BookList';
import BookDetail from './pages/BookDetail';
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from './context/AuthContext';

const AppContent = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="app-container">
      <Navigation />
      <main className="main-content">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/books" element={<BookList />} />
          <Route path="/books/:id" element={<BookDetail />} />

          {/* Protected Routes - only visible after login */}
          {isAuthenticated && (
            <>
              <Route
                path="/service"
                element={
                  <ProtectedRoute>
                    <Service />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/petprofile"
                element={
                  <ProtectedRoute>
                    <PetProfile />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/subscription"
                element={
                  <ProtectedRoute>
                    <Subscription />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/booknow"
                element={
                  <ProtectedRoute>
                    <BookNow />
                  </ProtectedRoute>
                }
              />
            </>
          )}

          {/* Redirect unknown routes */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;
