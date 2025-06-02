import React, { useState, useContext } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../Provider/AuthProvider";
import { GoogleAuthProvider } from "firebase/auth";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
// import { Helmet } from "react-helmet";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { signIn, googleSignIn } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const result = await signIn(email, password);
      const user = result.user;
      toast.success("Logged in successfully! Welcome " + user?.displayName);
      setTimeout(() => {
        navigate(location.state?.from || "/", { replace: true });
      }, 500);
    } catch (err) {
      setError("Invalid email or password. Please try again.");
      toast.error("Login failed: " + err.message);
    }
  };

  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await googleSignIn(provider);
      const user = result.user;
      toast.success("Logged in with Google successfully! Welcome " + user?.displayName);
      setTimeout(() => {
        navigate(location.state?.from || "/", { replace: true });
      }, 500);
    } catch (err) {
      setError("Google login failed. Please try again.");
      toast.error("Google Login Error: " + err.message);
    }
  };

  return (
    <div className="bg-gradient-to-b from-green-500 to-blue-400 dark:from-gray-800 dark:to-gray-900 min-h-screen">
      {/* <Helmet>
        <title>Login</title>
      </Helmet> */}
      <ToastContainer theme="colored" />
      <Navbar />
      <div className="flex items-center justify-center min-h-screen">
        <div className="card w-full max-w-2xl shadow-2xl rounded-lg p-10 bg-white dark:bg-gray-800">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold text-gray-800 dark:text-white mb-2">Please Login!</h1>
          </div>
          <div className="card-body">
            <form onSubmit={handleLogin}>
              <fieldset>
                <label className="label text-xl font-semibold text-gray-700 dark:text-gray-200">Email</label>
                <input
                  type="email"
                  className="input input-bordered w-full p-4 text-xl rounded-lg mb-6 bg-white dark:bg-gray-700 dark:text-white"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <label className="label text-xl font-semibold text-gray-700 dark:text-gray-200">Password</label>
                <input
                  type="password"
                  className="input input-bordered w-full p-4 text-xl rounded-lg mb-4 bg-white dark:bg-gray-700 dark:text-white"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
                <div className="text-right mb-3">
                  <a className="link link-hover text-red-500 text-[16px]">Forgot password?</a>
                </div>
                <button
                  type="submit"
                  className="btn w-full py-4 text-xl font-bold rounded-lg bg-gradient-to-b from-green-500 to-blue-400 hover:opacity-90 text-white"
                >
                  Login
                </button>
              </fieldset>
            </form>
            <button
              onClick={handleGoogleLogin}
              className="mt-4 w-full py-4 text-xl btn font-bold rounded-lg bg-white dark:bg-gray-700 hover:bg-blue-100 dark:hover:bg-gray-600 text-gray-800 dark:text-white flex items-center justify-center space-x-3"
            >
              <img
                src="https://i.ibb.co.com/5xMMFjjG/Google-G-logo-svg.png"
                alt="Google logo"
                className="w-6 h-6"
              />
              <span className="text-red-500">Login with</span>
              <span className="text-green-500">Google</span>
            </button>
            <div className="text-center mt-8">
              <p className="text-gray-600 dark:text-gray-300 text-lg">
                Don't have an account?
                <NavLink to="/register">
                  <span className="text-blue-500 font-medium link link-hover ml-1">Register here!</span>
                </NavLink>
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Login;
