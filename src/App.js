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
// Admin imports
import AdminLogin from './admin/pages/AdminLogin';
import AdminDashboard from './admin/pages/AdminDashboard';
import UserManagement from './admin/pages/UserManagement';
import ServiceManagement from './admin/pages/ServiceManagement';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AuthProvider, useAuth } from './context/AuthContext';

const AppContent = () => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  // Temporarily bypass loading to debug
  // if (loading) {
  //   return <div className="loading">Loading...</div>;
  // }

  const isLoginPage = location.pathname === '/login' || location.pathname === '/admin/login';

  return (
    <div className="app-container">
      <Navigation />
      <main className={`main-content ${isLoginPage ? 'login-page-main' : ''}`}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/books" element={<BookList />} />
          <Route path="/books/:id" element={<BookDetail />} />

          {/* Admin Routes */}
          {isAuthenticated && (
            <>
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/users"
                element={
                  <ProtectedRoute>
                    <UserManagement />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/services"
                element={
                  <ProtectedRoute>
                    <ServiceManagement />
                  </ProtectedRoute>
                }
              />
            </>
          )}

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
