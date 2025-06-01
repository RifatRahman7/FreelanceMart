import React, { useContext, useEffect, useState } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { AuthContext } from '../Provider/AuthProvider';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

const PostedTask = () => {
    const { user } = useContext(AuthContext);
    const [myTasks, setMyTasks] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        if (user?.email) {
            console.log("Fetching tasks for user:", user.email);
            fetch(`http://localhost:3000/my-tasks?email=${user.email}`)
                .then(res => res.json())
                .then(data => {
                    console.log("My Tasks:", data);
                    setMyTasks(data)
                })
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
                fetch(`http://localhost:3000/tasks/${id}`, {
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
        })
    }


    return (
        <div>
            <Navbar />
            <div className="min-h-screen bg-gradient-to-br from-green-500 via-green-400 to-blue-500  px-4 py-10">
                <div className="max-w-6xl mx-auto bg-white shadow-md rounded-lg p-6">
                    <h2 className="text-3xl font-bold text-center text-gray-800 mb-6 pop">My Posted Tasks</h2>

                    {myTasks.length === 0 ? (
                        <p className="text-center text-gray-500 text-lg pop">You haven’t posted any tasks yet.</p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="min-w-full font-[600] text-left text-gray-700">
                                <thead className="bg-blue-600 text-white text-base pop">
                                    <tr>
                                        <th className="pop text-lg  py-3 px-4">Title</th>
                                        <th className="pop py-3 px-4">Category</th>
                                        <th className="pop py-3 px-4">Budget</th>
                                        <th className="pop py-3 px-4">Deadline</th>
                                        <th className="pop py-3 px-4 text-center">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {myTasks.map(task => (
                                        <tr key={task._id} className="border-b hover:bg-blue-50 transition duration-200">
                                            <td className="pop text-lg font-bold py-3 px-4">{task.title}</td>
                                            <td className="pop text-lg font-bold py-3 px-4">{task.category}</td>
                                            <td className="pop text-lg font-bold py-3 px-4">{task.budget}</td>
                                            <td className="pop text-lg font-bold py-3 px-4">{task.deadline}</td>
                                            <td className="pop text-lg font-bold py-3 px-4 flex flex-wrap gap-2 justify-center">
                                                <button
                                                    onClick={() => navigate(`/update-task/${task._id}`)}
                                                    className="btn bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-md font-semibold"
                                                >
                                                    Update
                                                </button>
                                                <button
                                                       onClick={() => handleDelete(task._id)}
                                                    className="btn bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-md font-semibold"
                                                >
                                                    Delete
                                                </button>
                                                <button
                                                    onClick={() => navigate(`/task-bids/${task._id}`)}
                                                    className="btn bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md font-semibold"
                                                >
                                                    Bids
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default PostedTask;
