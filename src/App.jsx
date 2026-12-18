import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Layout from './components/Layout';
import ErrorBoundary from './components/ErrorBoundary';
import { loadConfig } from './services/configLoader';
import InvitationPage from './pages/InvitationPage';
import RSVPPage from './pages/RSVPPage';
import './index.css';

function App() {
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const initializeApp = async () => {
      try {
        const loadedConfig = await loadConfig();
        setConfig(loadedConfig);
      } catch (err) {
        setError(err.message);
        console.error('Failed to initialize app:', err);
      } finally {
        setLoading(false);
      }
    };

    initializeApp();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-pastel-cream">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pastel-blush-200 mx-auto"></div>
          <p className="text-pastel-warmGray mt-4">Loading invitation...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-pastel-cream p-4">
        <div className="bg-white rounded-lg shadow-medium p-8 max-w-md text-center">
          <h1 className="text-2xl font-bold text-pastel-charcoal mb-4">Setup Error</h1>
          <p className="text-pastel-warmGray mb-4">{error}</p>
          <p className="text-sm text-pastel-warmGray mb-6">
            Make sure the backend API is running at {import.meta.env.VITE_API_BASE_URL}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="btn-primary"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <Router>
        <Layout config={config}>
          <Routes>
            <Route path="/" element={<InvitationPage config={config} />} />
            <Route path="/rsvp" element={<RSVPPage config={config} />} />
            <Route path="*" element={
              <div className="text-center py-24">
                <h1 className="text-4xl font-bold text-pastel-charcoal mb-4">Page Not Found</h1>
                <p className="text-pastel-warmGray mb-8">Sorry, we couldn't find that page.</p>
                <a href="/" className="btn-primary inline-block">
                  Back to Invitation
                </a>
              </div>
            } />
          </Routes>
        </Layout>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
