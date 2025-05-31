import React from "react";
import Navbar from "./Navbar";
import { NavLink } from "react-router";
import Footer from "./Footer";

const Login = () => {
    return (
        <div>
            <Navbar></Navbar>
            <div className="pop hero bg-gradient-to-b from-green-500 to-blue-400 min-h-screen flex items-center justify-center">
                <div className="card bg-white w-full max-w-2xl shadow-2xl rounded-lg p-10">
                    <div className="text-center">
                        <h1 className="text-4xl font-extrabold text-gray-800 mb-2">Please Login!</h1>
                    </div>
                    <div className="card-body">
                        <form>
                            <fieldset className="fieldset">
                                <label className="label text-xl font-semibold text-gray-700">Email</label>
                                <input
                                    type="email"
                                    className="input input-bordered w-full p-4 text-xl rounded-lg mb-6"
                                    placeholder="Enter your email"
                                    // value={email}
                                    // onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                                <label className="label text-xl font-semibold text-gray-700">Password</label>
                                <input
                                    type="password"
                                    className="input input-bordered w-full p-4 text-xl rounded-lg mb-4"
                                    placeholder="Enter your password"
                                    // value={password}
                                    // onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                                {/* {error && <p className="text-red-500 text-sm mb-3">{error}</p>} */}
                                <div className="text-right mb-3">
                                    <a className="link link-hover text-red-500 text-[16px]">Forgot password?</a>
                                </div>
                                <button
                                    type="submit"
                                    className="btn btn-primary w-full py-4 text-xl font-bold rounded-lg bg-gradient-to-b from-green-500 to-blue-400 hover:bg-blue-700 text-white"
                                >
                                    Login
                                </button>
                            </fieldset>
                        </form>
                        <button
                            
                            className="mt-4 btn btn-primary w-full py-4 text-xl font-bold rounded-lg bg-white hover:bg-blue-100 text-white flex items-center justify-center space-x-3"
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
                            <p className="text-gray-600 text-lg">
                                Don't have an account?
                                <NavLink to="/register">
                                    <a className="text-blue-500 font-medium link link-hover ml-1">Register here!</a>
                                </NavLink>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Login;