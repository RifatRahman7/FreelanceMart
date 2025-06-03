import React, { useEffect, useState } from 'react';
import Navbar from './Navbar';
import { Link } from 'react-router-dom';
import Footer from './Footer';
import { Helmet } from 'react-helmet';

const BrowseTask = () => {
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        fetch('https://freelance-mart-server.vercel.app/tasks')
            .then(res => res.json())
            .then(data => setTasks(data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div>
            <Helmet>
                <title>Freelance-Mart-Browse-task</title>
            </Helmet>
            <Navbar />

            <div className="text-center">
                <h1 className="text-4xl md:text-5xl text-white font-bold p-5 pop bg-gradient-to-br from-green-500 via-green-400 to-blue-500 dark:from-gray-800 dark:via-gray-900 dark:to-gray-950">
                    All Tasks
                </h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6 bg-gradient-to-br from-green-400 via-blue-500 to-green-500 dark:from-gray-800 dark:via-gray-900 dark:to-gray-950 min-h-screen max-w-full md:px-30 mx-auto">
                {tasks.map(task => (
                    <div
                        key={task._id}
                        className="backdrop-blur-md bg-white/30 dark:bg-gray-700/30 rounded-xl p-4 shadow-lg hover:shadow-2xl relative overflow-hidden group hover:scale-105 transition-transform duration-300"
                    >
                        <img
                            src={task.image}
                            alt={task.title}
                            className="w-full h-40 object-cover rounded-lg mb-4 opacity-80 group-hover:opacity-100 transition"
                        />
                        <h3 className="pop text-xl font-semibold text-white drop-shadow-md mb-2 dark:text-white">
                            {task.title}
                        </h3>
                        <p className="pop text-sm text-white/90 mb-1 dark:text-gray-300">
                            <span className="pop font-medium">Category:</span> {task.category}
                        </p>
                        <p className="pop text-sm text-white/90 mb-1 dark:text-gray-300">
                            <span className="pop font-medium">Budget:</span> {task.budget}
                        </p>
                        <p className="pop text-sm text-white/90 mb-1 dark:text-gray-300">
                            <span className="pop font-medium">Deadline:</span> {task.deadline}
                        </p>
                        <p className="pop text-sm text-white/90 mb-3 dark:text-gray-300">
                            <span className="pop font-medium">Client:</span> {task.userName}
                        </p>
                        <Link
                            to={`/task/${task._id}`}
                            className="pop inline-block bg-white text-blue-600 font-semibold px-4 py-2 rounded-lg shadow-md hover:bg-blue-100 transition dark:bg-gray-300 dark:text-blue-700 dark:hover:bg-gray-200"
                        >
                            View Task
                        </Link>
                    </div>
                ))}
            </div>

            <Footer />
        </div>
    );
};

export default BrowseTask;
