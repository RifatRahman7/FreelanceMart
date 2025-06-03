import React, { useState, useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { AuthContext } from '../Provider/AuthProvider';
import { toast, ToastContainer } from 'react-toastify';
import { Helmet } from 'react-helmet';
import 'react-toastify/dist/ReactToastify.css';

const Register = () => {
    const { createUser, setUser, updateUser, googleSignIn } = useContext(AuthContext);
    const [nameError, setNameError] = useState("");
    const [passwordError, setPasswordError] = useState("");
    const navigate = useNavigate();

    const handleRegister = (e) => {
        e.preventDefault();
        const form = e.target;
        const name = form.name.value;
        const photo = form.photo.value;
        const email = form.email.value;
        const password = form.password.value;

        if (name.length < 5) {
            setNameError("Name should be more than 5 characters");
            return;
        } else {
            setNameError("");
        }

        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
        if (!passwordRegex.test(password)) {
            setPasswordError("Password must be at least 6 characters long and include uppercase and lowercase letters.");
            return;
        } else {
            setPasswordError("");
        }

        createUser(email, password)
            .then((result) => {
                const newUser = result.user;
                toast.success("Registration successful!");
                return updateUser({ displayName: name, photoURL: photo }).then(() => {
                    setUser({ ...newUser, displayName: name, photoURL: photo });
                    navigate("/");
                });
            })
            .catch((error) => {
                toast.error(`${error.message} (${error.code})`);
            });
    };

    const handleGoogleLogin = () => {
        googleSignIn()
            .then((result) => {
                toast.success("Logged in with Google as " + result.user.displayName);
                navigate("/");
            })
            .catch((error) => {
                toast.error("Google Login Error: " + error.message);
            });
    };

    return (
        <div className="bg-gradient-to-b from-green-500 to-blue-400 dark:from-gray-800 dark:to-gray-900 min-h-screen">
            <Helmet><title>Register</title></Helmet>
            <ToastContainer theme="colored" />
            <Navbar />
            <div className="hero min-h-screen flex items-center justify-center">
                <div className="card w-full max-w-2xl shadow-2xl rounded-lg p-10 bg-white dark:bg-gray-800">
                    <div className="text-center">
                        <h1 className="pop text-4xl md:text-[42px] font-extrabold text-gray-800 dark:text-white mb-2">
                            Please Register!
                        </h1>
                    </div>
                    <form onSubmit={handleRegister} className="card-body">
                        <fieldset>
                            <label className="pop label text-xl font-semibold text-gray-700 dark:text-gray-200">Name</label>
                            <input
                                type="text"
                                name="name"
                                placeholder="Enter your Name"
                                className="pop input input-bordered w-full p-4 text-xl rounded-lg mb-2 bg-white dark:bg-gray-700 dark:text-white"
                                required
                            />
                            {nameError && <p className="text-sm text-red-600 mb-2">{nameError}</p>}

                            <label className="pop label text-xl font-semibold text-gray-700 dark:text-gray-200">Email</label>
                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                className="pop input input-bordered w-full p-4 text-xl rounded-lg mb-2 bg-white dark:bg-gray-700 dark:text-white"
                                required
                            />

                            <label className="pop label text-xl font-semibold text-gray-700 dark:text-gray-200">Photo URL</label>
                            <input
                                type="text"
                                name="photo"
                                placeholder="Enter your Photo URL"
                                className="input input-bordered w-full p-4 text-xl rounded-lg mb-2 bg-white dark:bg-gray-700 dark:text-white"
                                required
                            />

                            <label className="pop label text-xl font-semibold text-gray-700 dark:text-gray-200">Password</label>
                            <input
                                type="password"
                                name="password"
                                placeholder="Enter your password"
                                className="pop input input-bordered w-full p-4 text-xl rounded-lg mb-2 bg-white dark:bg-gray-700 dark:text-white"
                                required
                            />
                            {passwordError && <p className="text-sm text-red-600 mb-2">{passwordError}</p>}

                            <button
                                type="submit"
                                className="pop btn btn-primary w-full py-4 text-xl font-bold rounded-lg bg-gradient-to-b from-green-500 to-blue-400 hover:from-green-600 hover:to-blue-500 text-white mt-5"
                            >
                                Register
                            </button>
                        </fieldset>
                    </form>

                    <button
                        onClick={handleGoogleLogin}
                        className="pop mt-4 btn btn-primary w-full py-4 text-xl font-bold rounded-lg bg-white dark:bg-gray-700 hover:bg-blue-100 text-white dark:text-white flex items-center justify-center space-x-3"
                    >
                        <img
                            src="https://i.ibb.co.com/5xMMFjjG/Google-G-logo-svg.png"
                            alt="Google logo"
                            className="w-6 h-6"
                        />
                        <span className="text-red-500 pop">Login with</span>
                        <span className="text-green-500 pop">Google</span>
                    </button>

                    <div className="text-center mt-8 gap-2">
                        <p className="flex pop justify-center text-gray-600 dark:text-gray-300 text-[16px] md:text-lg">
                            Already have an account?
                            <NavLink to="/login">
                                <button className="text-green-500 text-sm md:text-lg link link-hover ml-1 font-medium">Please Login!</button>
                            </NavLink>
                        </p>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Register;
