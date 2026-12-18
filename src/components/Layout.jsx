/**
 * Main layout wrapper with header and footer
 */
import { Link, useLocation } from 'react-router-dom';

export default function Layout({ config, children }) {
  const { invitation } = config || {};
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Falling Sparkles */}
      {[...Array(15)].map((_, i) => (
        <div key={i} className="sparkle-fall">✨</div>
      ))}
      {/* Header */}
      <header className="shadow-soft" style={{
        background: 'linear-gradient(90deg, #D4845C 0%, #E8A860 50%, #D4845C 100%)',
        boxShadow: '0 8px 24px rgba(212, 132, 92, 0.2)'
      }}>
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-5xl font-bold text-white drop-shadow-lg">
                Navya & -----
              </h1>
              {invitation?.invitationTitle && (
                <p className="text-xl text-amber-100 mt-3 italic font-semibold drop-shadow">
                  ✨ {invitation.invitationTitle} ✨
                </p>
              )}
            </div>
            <nav className="flex gap-4">
              <Link
                to="/"
                className={`px-4 py-2 rounded font-semibold ${
                  location.pathname === '/'
                    ? 'bg-white text-amber-800'
                    : 'text-white hover:bg-amber-100 hover:text-amber-900'
                }`}
              >
                Events
              </Link>
              <Link
                to="/rsvp"
                className={`px-4 py-2 rounded font-semibold ${
                  location.pathname === '/rsvp'
                    ? 'bg-white text-amber-800'
                    : 'text-white hover:bg-amber-100 hover:text-amber-900'
                }`}
              >
                RSVP
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="mt-12" style={{
        background: 'linear-gradient(90deg, #2C1810 0%, #3D2817 50%, #2C1810 100%)',
        boxShadow: '0 -8px 24px rgba(0, 0, 0, 0.15)'
      }}>
        <div className="max-w-6xl mx-auto px-4 py-6 text-center text-amber-100 text-sm">
          <p>Thank you for celebrating with us</p>
        </div>
      </footer>
    </div>
  );
}
