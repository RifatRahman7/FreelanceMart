import React, { useContext, useEffect, useState } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { AuthContext } from '../Provider/AuthProvider';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { Helmet } from 'react-helmet';

const PostedTask = () => {
    const { user } = useContext(AuthContext);
    const [myTasks, setMyTasks] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        if (user?.email) {
            fetch(`https://freelance-mart-server.vercel.app/my-tasks?email=${user.email}`)
                .then(res => res.json())
                .then(data => setMyTasks(data))
                .catch(err => console.error("Error fetching tasks:", err));
        }
    }, [user]);

    const handleDelete = (id) => {
        Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Yes, delete it!'
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`https://freelance-mart-server.vercel.app/tasks/${id}`, {
                    method: 'DELETE',
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.deletedCount > 0) {
                            toast.success("Task deleted successfully!");
                            setMyTasks(prev => prev.filter(task => task._id !== id));
                        } else {
                            toast.error("Failed to delete task.");
                        }
                    })
                    .catch(err => {
                        console.error("Delete failed:", err);
                        toast.error("Failed to delete task.");
                    });
            }
        });
    };

    return (
        <div>
            <Helmet>
                <title>Freelance-Mart-Posted-Task</title>
            </Helmet>
            <Navbar />
            <div className="min-h-screen bg-gradient-to-br from-green-500 via-green-400 to-blue-500 px-4 py-10 dark:from-gray-800 dark:via-gray-900 dark:to-gray-950">
                <div className="max-w-6xl mx-auto bg-white shadow-md rounded-lg p-4 sm:p-6 dark:bg-gray-800">
                    <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-6 pop dark:text-white">
                        My Posted Tasks
                    </h2>

                    {myTasks.length === 0 ? (
                        <p className="text-center text-gray-500 text-sm sm:text-lg pop dark:text-gray-300">
                            You haven’t posted any tasks yet.
                        </p>
                    ) : (
                        <div className="w-full">
                            <div className="hidden md:block overflow-x-auto">
                                <table className="min-w-full text-md text-left text-gray-700 dark:text-white">
                                    <thead className="bg-blue-600 text-white pop dark:bg-blue-700">
                                        <tr>
                                            <th className="py-3 px-4">Title</th>
                                            <th className="py-3 px-4">Category</th>
                                            <th className="py-3 px-4">Budget</th>
                                            <th className="py-3 px-4 text-center">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {myTasks.map(task => (
                                            <tr
                                                key={task._id}
                                                className="border-b hover:bg-blue-50 dark:hover:bg-gray-700"
                                            >
                                                <td className="py-3 px-4 font-semibold">{task.title}</td>
                                                <td className="py-3 px-4 font-semibold">{task.category}</td>
                                                <td className="py-3 px-4 font-semibold">{task.budget}</td>
                                                <td className="py-3 px-4 flex gap-2 justify-center">
                                                    <button
                                                        onClick={() => navigate(`/update-task/${task._id}`)}
                                                        className="bg-green-500 btn hover:bg-green-600 text-white px-3 py-1 rounded text-sm"
                                                    >
                                                        Update
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(task._id)}
                                                        className="bg-red-600 btn hover:bg-red-700 text-white px-3 py-1 rounded text-sm"
                                                    >
                                                        Delete
                                                    </button>
                                                    <button
                                                        onClick={() => navigate(`/task-bids/${task._id}`)}
                                                        className="bg-blue-500 btn hover:bg-blue-600 text-white px-3 py-1 rounded text-sm"
                                                    >
                                                        Bids
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <div className="md:hidden space-y-4">
                                {myTasks.map(task => (
                                    <div
                                        key={task._id}
                                        className="bg-white dark:bg-gray-700 rounded-md shadow-md p-3 space-y-2 text-sm"
                                    >
                                        <div>
                                            <span className="font-semibold text-gray-600 dark:text-gray-300">Title: </span>
                                            <span className="text-gray-800 dark:text-white">{task.title}</span>
                                        </div>
                                        <div>
                                            <span className="font-semibold text-gray-600 dark:text-gray-300">Category: </span>
                                            <span className="text-gray-800 dark:text-white">{task.category}</span>
                                        </div>
                                        <div>
                                            <span className="font-semibold text-gray-600 dark:text-gray-300">Budget: </span>
                                            <span className="text-gray-800 dark:text-white">{task.budget}</span>
                                        </div>
                                        <div className="flex flex-wrap gap-2 pt-2">
                                            <button
                                                onClick={() => navigate(`/update-task/${task._id}`)}
                                                className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-xs"
                                            >
                                                Update
                                            </button>
                                            <button
                                                onClick={() => handleDelete(task._id)}
                                                className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-xs"
                                            >
                                                Delete
                                            </button>
                                            <button
                                                onClick={() => navigate(`/posted-task/${task._id}`)}
                                                className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-xs"
                                            >
                                                Bids
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default PostedTask;
