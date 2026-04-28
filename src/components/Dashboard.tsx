import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Outlet, Link } from 'react-router-dom';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-blue-600 text-white p-4 shadow-lg">
        <div className="max-w-6xl mx-auto flex justify-between gap-3 items-center">
          <h1 className="text-2xl font-bold bg-orange-600 text-white rounded">Ticketing System</h1>
          <Link to="/dashboard/content" className="text-xl">
            Dashboard
          </Link>
          <Link to="/dashboard/tickets" className="text-xl">
            Ticket Manager
          </Link>
          <Link to="/dashboard/employees" className="text-xl">
            Employee Manager
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-lg">Welcome, <strong>{user?.username}</strong></span>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-700 px-4 py-2 rounded-lg font-semibold transition"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
}
