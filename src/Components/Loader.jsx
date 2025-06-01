import React from 'react';

const Loader = () => {
    return (
        <div className='flex items-center justify-center h-screen bg-gradient-to-br from-blue-400 via-green-500 to-indigo-500'>
            <span className="loading loading-bars loading-lg"></span>
        </div>
    );
};

export default Loader;