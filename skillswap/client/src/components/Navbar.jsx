import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-xl font-bold text-brand-600">
          SkillSwap
        </Link>
        <div className="flex items-center gap-4 text-sm font-medium">
          <Link to="/browse" className="hover:text-brand-600">
            Browse Skills
          </Link>
          {user ? (
            <>
              <Link to="/dashboard" className="hover:text-brand-600">
                Dashboard
              </Link>
              <Link to={`/profile/${user.id}`} className="hover:text-brand-600">
                Profile
              </Link>
              <button onClick={logout} className="rounded bg-slate-200 px-3 py-1.5 hover:bg-slate-300">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-brand-600">
                Login
              </Link>
              <Link to="/register" className="rounded bg-brand-500 px-3 py-1.5 text-white hover:bg-brand-600">
                Get Started
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
