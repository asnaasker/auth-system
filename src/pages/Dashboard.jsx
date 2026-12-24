import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

function Dashboard() {

  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-md">

        <h1 className="text-3xl font-bold mb-4">
          Welcome, {user?.fullName}!
        </h1>

        <p className="text-gray-600 mb-2">
          Username: {user?.username}
        </p>

        <p className="text-gray-600 mb-6">
          Email: {user?.email}
        </p>

        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700"
        >
          Logout
        </button>

      </div>

    </div>
  );
}

export default Dashboard;