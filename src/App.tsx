import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Homepage } from './pages/Homepage';
import { Examples } from './pages/Examples';
import { OrderForm } from './pages/OrderForm';
import { Contact } from './pages/Contact';
import { TermsAndConditions } from './pages/TermsAndConditions';
import { AuthProvider } from './contexts/AuthContext';

// Component to handle scrolling to top on route change
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-950 dark">
          <ScrollToTop />
          <Navbar />
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/examples" element={<Examples />} />
            <Route path="/order" element={<OrderForm />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/terms" element={<TermsAndConditions />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;