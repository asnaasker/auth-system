import { Link } from 'react-router-dom';

function NotFound() {

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">

      <h1 className="text-6xl font-bold text-red-600 mb-4">
        404
      </h1>

      <h2 className="text-2xl font-semibold mb-4">
        Page Not Found
      </h2>

      <p className="text-gray-600 mb-6">
        Sorry, the page you are looking for does not exist.
      </p>

      <Link
        to="/login"
        className="bg-blue-600 text-white px-6 py-2 rounded"
      >
        Go to Login
      </Link>

    </div>
  );
}

export default NotFound;