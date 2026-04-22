import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium tracking-wide transition-colors ${
      isActive ? 'text-ink-900' : 'text-ink-500 hover:text-ink-900'
    }`;

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <header className="sticky top-0 z-50 bg-cream-50/85 backdrop-blur-md border-b border-ink-100">
      <div className="section flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="w-8 h-8 bg-ink-900 text-cream-50 font-display font-bold flex items-center justify-center">
            S
          </span>
          <span className="font-display text-xl font-medium tracking-tight text-ink-900 group-hover:text-ochre-600 transition-colors">
            Shiftro
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <NavLink to="/courses" className={navLinkClass}>Courses</NavLink>
          <NavLink to="/about" className={navLinkClass}>About</NavLink>
          <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
          {user && user.role === 'student' && (
            <NavLink to="/dashboard" className={navLinkClass}>Dashboard</NavLink>
          )}
          {user && user.role === 'admin' && (
            <NavLink to="/admin" className={navLinkClass}>Admin</NavLink>
          )}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          {!user ? (
            <>
              <Link to="/login" className="btn-ghost">Log in</Link>
              <Link to="/signup" className="btn-primary">Sign up</Link>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <span className="text-sm text-ink-500">
                {user.fullName.split(' ')[0]}
              </span>
              <button onClick={handleLogout} className="btn-ghost">Logout</button>
            </div>
          )}
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 text-ink-900"
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-ink-100 bg-cream-50">
          <div className="section py-4 flex flex-col gap-4">
            <NavLink to="/courses" className={navLinkClass} onClick={() => setMenuOpen(false)}>Courses</NavLink>
            <NavLink to="/about" className={navLinkClass} onClick={() => setMenuOpen(false)}>About</NavLink>
            <NavLink to="/contact" className={navLinkClass} onClick={() => setMenuOpen(false)}>Contact</NavLink>
            {user && user.role === 'student' && (
              <NavLink to="/dashboard" className={navLinkClass} onClick={() => setMenuOpen(false)}>Dashboard</NavLink>
            )}
            {user && user.role === 'admin' && (
              <NavLink to="/admin" className={navLinkClass} onClick={() => setMenuOpen(false)}>Admin</NavLink>
            )}
            <div className="flex gap-2 pt-2 border-t border-ink-100">
              {!user ? (
                <>
                  <Link to="/login" className="btn-secondary flex-1" onClick={() => setMenuOpen(false)}>Log in</Link>
                  <Link to="/signup" className="btn-primary flex-1" onClick={() => setMenuOpen(false)}>Sign up</Link>
                </>
              ) : (
                <button onClick={() => { handleLogout(); setMenuOpen(false); }} className="btn-secondary flex-1">Logout</button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
