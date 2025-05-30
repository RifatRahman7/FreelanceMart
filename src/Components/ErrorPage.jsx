import React from 'react';
import { useNavigate } from 'react-router-dom';

const ErrorPage = () => {
    const navigate = useNavigate();

    return (
        <div className="mulish bg-gray-50 flex items-center justify-center min-h-screen p-6">
            <div className="text-center max-w-md">
                <h1 className="text-6xl font-bold text-red-600 mb-4">Error 404</h1>
                <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-2">
                    Page Not Found
                </h2>
                <p className="text-gray-600 mb-6">
                    Sorry, the page you are looking for does not exist.
                </p>
                <button
                    className="mt-4 px-6 py-2 bg-green-600 text-white rounded hover:bg-green-800 transition"
                    onClick={() => navigate('/')}
                >
                    Back to Home
                </button>
            </div>
        </div>
    );
};

export default ErrorPage;