import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">

        <h1 className="text-3xl font-bold text-blue-600">
          TaskFlow
        </h1>

        <div className="flex gap-8 text-lg">

          <Link
            to="/"
            className="hover:text-blue-600 duration-300"
          >
            Home
          </Link>

          {!token ? (
            <>
              <Link
                to="/login"
                className="hover:text-blue-600 duration-300"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="hover:text-blue-600 duration-300"
              >
                Register
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/dashboard"
                className="hover:text-blue-600 duration-300"
              >
                Dashboard
              </Link>

              <button
                onClick={handleLogout}
                className="text-red-600 hover:text-red-800 font-semibold"
              >
                Logout
              </button>
            </>
          )}

        </div>

      </div>
    </nav>
  );
}

export default Navbar;