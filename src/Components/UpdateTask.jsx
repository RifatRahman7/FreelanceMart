import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { toast } from "react-toastify";
import Loader from "./Loader";
import { Helmet } from "react-helmet";
import Swal from "sweetalert2";

const UpdateTask = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [taskData, setTaskData] = useState(null);

    const categories = [
        "Web Development",
        "Graphic Design",
        "Content Writing",
        "Marketing",
        "UI/UX Design",
        "Video Editing",
    ];

    const formatDate = (dateString) => {
        if (!dateString) return "";
        const date = new Date(dateString);
        return isNaN(date.getTime()) ? "" : date.toISOString().split("T")[0];
    };

    useEffect(() => {
        fetch(`https://freelance-mart-server.vercel.app/tasks/${id}`)
            .then((res) => res.json())
            .then((data) => {
                setTaskData(data);
            })
            .catch((err) => {
                console.error("Error fetching task:", err);
                toast.error("Failed to load task data");
            });
    }, [id]);

    const handleSubmit = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const updatedTask = Object.fromEntries(formData.entries());

        fetch(`https://freelance-mart-server.vercel.app/tasks/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(updatedTask),
        })
            .then((res) => res.json())
            .then((data) => {
                if (data.modifiedCount > 0) {
                    Swal.fire({
                        title: "Success!",
                        text: "Task updated successfully.",
                        icon: "success",
                        confirmButtonColor: "#3085d6",
                        confirmButtonText: "OK",
                    }).then(() => {
                        navigate("/posted-task");
                    });
                    toast.success("Task updated successfully!");
                } else {
                    toast.warning("No changes were made.");
                }
            })
            .catch((err) => {
                console.error("Error updating task:", err);
                toast.error("Failed to update task");
            });
    };

    if (!taskData) {
        return <Loader />;
    }

    return (
        <div>
            <Helmet>
                <title>Freelance-Mart-Update-Task</title>
            </Helmet>
            <Navbar />
            <div className="min-h-screen bg-gradient-to-tr from-indigo-500 via-green-400 to-blue-400 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center py-10 px-4">
                <div className="w-full max-w-2xl bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
                    <h2 className="text-4xl pop font-bold text-center text-gray-800 dark:text-white mb-6">
                        Update Task
                    </h2>
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block pop text-gray-700 dark:text-gray-200 font-medium mb-1 text-xl">Task Title</label>
                            <input
                                type="text"
                                name="title"
                                defaultValue={taskData.title}
                                required
                                className="w-full pop p-3 border border-gray-400 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block pop text-gray-700 dark:text-gray-200 font-medium text-xl mb-1">Category</label>
                            <select
                                name="category"
                                defaultValue={taskData.category}
                                className="w-full pop p-3 border border-gray-400 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
                            >
                                {categories.map((cat) => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block pop text-gray-700 dark:text-gray-200 font-medium text-xl mb-1">Description</label>
                            <textarea
                                name="description"
                                rows="4"
                                required
                                defaultValue={taskData.description}
                                className="w-full pop p-3 border border-gray-400 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block pop text-gray-700 dark:text-gray-200 font-medium text-xl mb-1">Image URL</label>
                            <input
                                type="text"
                                name="image"
                                defaultValue={taskData.image}
                                required
                                className="w-full pop p-3 border border-gray-400 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block pop text-gray-700 dark:text-gray-200 font-medium text-xl mb-1">Deadline</label>
                            <input
                                type="date"
                                name="deadline"
                                defaultValue={formatDate(taskData.deadline)}
                                required
                                className="w-full pop p-3 border border-gray-400 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block pop text-gray-700 dark:text-gray-200 font-medium text-xl mb-1">Budget</label>
                            <input
                                type="text"
                                name="budget"
                                defaultValue={taskData.budget}
                                required
                                className="w-full pop p-3 border border-gray-400 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block pop text-gray-700 dark:text-gray-200 font-medium text-xl mb-1">User Name</label>
                            <input
                                type="text"
                                name="userName"
                                defaultValue={taskData.userName}
                                readOnly
                                required
                                className="w-full pop p-3 bg-gray-100 dark:bg-gray-700 border border-gray-400 dark:border-gray-600 dark:text-white rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block pop text-gray-700 dark:text-gray-200 font-medium text-xl mb-1">User Email</label>
                            <input
                                type="email"
                                name="userEmail"
                                defaultValue={taskData.userEmail}
                                readOnly
                                required
                                className="w-full pop p-3 bg-gray-100 dark:bg-gray-700 border border-gray-400 dark:border-gray-600 dark:text-white rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full pop btn bg-green-500 hover:bg-green-700 text-white font-semibold py-3 rounded-lg text-xl mt-3 transition duration-200"
                        >
                            Update Task
                        </button>
                    </form>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default UpdateTask;
