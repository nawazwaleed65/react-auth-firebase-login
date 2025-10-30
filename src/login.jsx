import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFirebase } from "./firebase";
import { FaGoogle, FaApple } from "react-icons/fa";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";

const LogIn = () => {
  const firebase = useFirebase();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    firebase
      .signInUser(formData.email, formData.password)
      .then(() => {
        alert("✅ Logged in successfully!");
        navigate("/list");
      })
      .catch((error) => {
        console.error("Login Error:", error.message);
        alert("❌ " + error.message);
      })
      .finally(() => setLoading(false));
  };

  const handleGoogle = () => {
    setLoading(true);
    firebase
      .signInWithGoogle()
      .then(() => {
        alert("✅ Logged in with Google!");
        navigate("/list");
      })
      .catch((error) => {
        console.error("Google Login Error:", error.message);
        alert("❌ " + error.message);
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="bg-white shadow-md rounded-2xl p-8 w-full max-w-md border border-gray-100">
        <div className="flex justify-center gap-1 mb-6">
          <button className="px-4 py-2 rounded text-white bg-gray-900 font-semibold mr-2">
            Login
          </button>
          <Link
            to="/signup"
            className="px-4 py-2 rounded-md text-gray-700 bg-gray-100 hover:bg-gray-200 font-semibold"
          >
            Sign Up
          </Link>
        </div>

        <div className="mb-7 space-y-3">
          <button
            onClick={handleGoogle}
            className="w-full mb-2 flex items-center justify-center gap-2 border border-gray-300 rounded py-3 font-medium text-gray-700 hover:bg-gray-50 transition"
          >
            <FaGoogle className="text-xl" /> Continue with Google
          </button>

          <button className="w-full flex items-center justify-center gap-2 border border-gray-300 rounded py-3 font-medium text-gray-700 hover:bg-gray-50 transition">
            <FaApple className="text-xl" /> Continue with Apple
          </button>
        </div>

        <div className="flex items-center my-6">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="mx-3 text-gray-500 text-sm">OR</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Email address
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email address"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-gray-700 font-medium">Password</label>
              <Nav.Link
                href="/forgot-password"
              >
                Forgot password?
              </Nav.Link>
              {/* <Link
                to=""
                className="text-sm text-gray-500 no-underline hover:no-underline"
              >
                Forgot password?
              </Link> */}
            </div>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full mb-3  py-3 rounded bg-gradient-to-b from-gray-800 to-gray-900 text-white font-semibold transition ${
              loading ? "opacity-60 cursor-not-allowed" : "hover:opacity-90"
            }`}
          >
            {loading ? "Logging in..." : "Log In"}
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-gray-600 text-sm mt-6">
          Don’t have an account yet?{" "}
          <Link
            to="/signup"
            className="text-gray-900 font-semibold hover:underline"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LogIn;

{
  /* <div className="flex items-center justify-center min-h-screen bg-gray-100">
  <div className="bg-white shadow-2xl shadow-black rounded-2xl p-8 w-full max-w-md">
    <h2 className="text-5xl font-extrabold text-center mb-6 ">
      <span className="bg-gradient-to-r from-red-500 via-green-400 to-blue-500 bg-clip-text text-transparent">
        Login{" "}
      </span>
      <span className="bg-gradient-to-r from-red-500 via-green-400 to-blue-500 bg-clip-text text-transparent">
        to{" "}
      </span>
      <span className="bg-gradient-to-r from-red-500 via-green-400 to-blue-500 bg-clip-text text-transparent">
        Your{" "}
      </span>
      <span className="bg-gradient-to-l from-red-500 via-green-400 to-blue-500 bg-clip-text text-transparent">
        Account{" "}
      </span>
    </h2>

    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter Email"
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-400 focus:border-blue-500 transition"
        />
      </div>

      <div className="relative">
        <input
          type={showPassword ? "text" : "password"}
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-400 focus:border-blue-500 transition pr-10"
        />
        <span
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
        >
          {showPassword ? (
            <HiOutlineEyeOff size={20} />
          ) : (
            <HiOutlineEye size={20} />
          )}
        </span>
      </div>

      <button
        type="submit"
        disabled={loading}
        className={`w-full text-white font-semibold py-2 rounded-lg shadow-md transition duration-300 transform ${
          loading
            ? "bg-gray-400 cursor-not-allowed opacity-70"
            : "bg-blue-600 hover:bg-blue-700 hover:scale-105 focus:ring-4 focus:ring-blue-300"
        }`}
      >
        {loading ? "Logging in..." : "Log In"}
      </button>
    </form>
    <Link
      to="/forgot-password"
      className="block text-right text-blue-600 text-sm mt-4 hover:underline hover:text-blue-700 transition-colors duration-200"
    >
      Forgot Password?
    </Link>

    <div className="flex justify-between mt-4 gap-4">
      <button
        onClick={handleGoogle}
        disabled={loading}
        className={`flex-1 text-white font-semibold py-3 rounded-lg shadow-md transition duration-300 transform ${
          loading
            ? "bg-gray-400 cursor-not-allowed opacity-70"
            : "bg-red-500 hover:bg-red-600 hover:scale-105 focus:ring-4 focus:ring-red-300"
        }`}
      >
        {loading ? "Please wait..." : "Google Sign-In"}
      </button>

      <button
        onClick={() => navigate("/signup")}
        className="flex-1 text-white font-semibold py-3 rounded-lg shadow-md bg-green-500 hover:bg-green-600 hover:scale-105 focus:ring-4 focus:ring-green-300 transition duration-300 transform"
      >
        Create Account
      </button>
    </div>
  </div>
</div>; */
}
