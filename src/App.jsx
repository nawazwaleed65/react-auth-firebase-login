import { useEffect, useState } from "react";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { useNavigate, Routes, Route, useLocation } from "react-router-dom";
import Header from "./Header";
import LogIn from "./Login";
import SignUp from "./SignUp";
import Home from "./Home";
import List from "./List";
import ForgotPassword from "./Forget";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const auth = getAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      const currentPath = location.pathname;

      if (user) {
        console.log("User logged in:", user.email);

        if (currentPath === "/login" || currentPath === "/signup") {
          navigate("/login");
        }
      } else {
        console.log(" User not logged in");
        if (currentPath !== "/login" && currentPath !== "/signup" && currentPath !== "/forgot-password") {
          navigate("/login");
        }
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, [auth, navigate, location]);

  if (loading) {
    return <div className="text-center mt-5">Loading...</div>;
  }

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/list" element={<List />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<LogIn />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Routes>
    </>
  );
}

export default App;
