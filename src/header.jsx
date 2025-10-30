import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

function Header() {
  const [user, setUser] = useState(null);
  const auth = getAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, [auth]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      navigate("/login");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  return (
    <header className="bg-gray-900 shadow-lg">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        <NavLink
          to="/"
          className="text-white text-xl font-semibold tracking-wide hover:text-blue-400 transition"
        >
          MyApp
        </NavLink>

        <div className="flex items-center space-x-6">
          {!user && (
            <>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `text-white hover:text-blue-400 transition font-medium no-underline focus:outline-none border-none ${
                    isActive ? "text-blue-400" : ""
                  }`
                }
              >
                Login
              </NavLink>

              <NavLink
                to="/signup"
                className={({ isActive }) =>
                  `text-white hover:text-blue-400 transition font-medium no-underline focus:outline-none border-none ${
                    isActive ? "text-blue-400" : ""
                  }`
                }
              >
                Sign Up
              </NavLink>
            </>
          )}

          <NavLink
            to="/list"
            className={({ isActive }) =>
              `text-white hover:text-blue-400 transition font-medium no-underline focus:outline-none border-none ${
                isActive ? "text-blue-400" : ""
              }`
            }
          >
            List
          </NavLink>

          <NavLink
            to="/"
            className={({ isActive }) =>
              `text-white  hover:text-blue-400 transition font-medium no-underline focus:outline-none border-none ${
                isActive ? "text-blue-400" : ""
              }`
            }
          >
            Show Data
          </NavLink>

          {user && (
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded font-medium transition"
            >
              Logout
            </button>
          )}
        </div>
      </nav>

      {user && (
        <div className="text-center bg-gray-800 text-gray-300 text-sm py-1">
          {/* Hello, <span className="font-semibold">{user.email}</span> */}
        </div>
      )}
    </header>
  );
}

export default Header;
