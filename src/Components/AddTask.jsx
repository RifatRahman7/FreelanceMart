import React, { useContext } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { toast } from "react-toastify";
import { AuthContext } from "../Provider/AuthProvider";
import Swal from "sweetalert2";
import { Helmet } from "react-helmet";

const AddTask = () => {
    const { user } = useContext(AuthContext);

    const categories = [
        "Web Development",
        "Graphic Design",
        "Content Writing",
        "Marketing",
        "UI/UX Design",
        "Video Editing",
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const newTask = Object.fromEntries(formData.entries());

        fetch("https://freelance-mart-server.vercel.app/tasks", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(newTask),
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.insertedId) {
                    Swal.fire({
                        title: "Success!",
                        text: "Task has been added successfully.",
                        icon: "success",
                        confirmButtonColor: "#3085d6",
                        confirmButtonText: "OK",
                    });
                    toast.success("Task added successfully!");
                    form.reset();
                }
            })
            .catch((err) => {
                console.error("Error adding task:", err);
                toast.error("Failed to add task.");
            });
    };

    return (
        <div>
            <Helmet>
                <title>Freelance-Mart-Add-task</title>
            </Helmet>
            <Navbar />
            <div className="min-h-screen bg-gradient-to-tr from-indigo-500 via-green-400 to-blue-400 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center py-10 px-4">
                <div className="w-full max-w-2xl bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
                    <h2 className="text-3xl pop font-bold text-center text-gray-800 dark:text-white mb-6">
                        Add a New Task
                    </h2>
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block pop text-gray-700 dark:text-gray-200 font-medium mb-1 text-xl">
                                Task Title
                            </label>
                            <input
                                type="text"
                                name="title"
                                required
                                className="w-full pop p-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
                                placeholder="Enter task title"
                            />
                        </div>

                        <div>
                            <label className="block pop text-gray-700 dark:text-gray-200 font-medium text-xl mb-1">
                                Category
                            </label>
                            <select
                                name="category"
                                className="w-full pop p-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
                            >
                                {categories.map((cat) => (
                                    <option key={cat} value={cat}>
                                        {cat}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block pop text-gray-700 dark:text-gray-200 font-medium text-xl mb-1">
                                Description
                            </label>
                            <textarea
                                name="description"
                                rows="4"
                                required
                                className="w-full pop p-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
                                placeholder="Describe what needs to be done..."
                            />
                        </div>

                        <div>
                            <label className="block pop text-gray-700 dark:text-gray-200 font-medium text-xl mb-1">
                                Image URL
                            </label>
                            <input
                                type="text"
                                name="image"
                                required
                                className="w-full pop p-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
                                placeholder="Enter image URL"
                            />
                        </div>

                        <div>
                            <label className="block pop text-gray-700 dark:text-gray-200 font-medium text-xl mb-1">
                                Deadline
                            </label>
                            <input
                                type="date"
                                name="deadline"
                                required
                                className="w-full pop p-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block pop text-gray-700 dark:text-gray-200 font-medium text-xl mb-1">
                                Budget
                            </label>
                            <input
                                type="text"
                                name="budget"
                                required
                                className="w-full pop p-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
                                placeholder="$100 - $500"
                            />
                        </div>

                        <div>
                            <label className="block pop text-gray-700 dark:text-gray-200 font-medium text-xl mb-1">
                                User Name
                            </label>
                            <input
                                type="text"
                                name="userName"
                                value={user.displayName}
                                readOnly
                                required
                                className="w-full pop p-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block pop text-gray-700 dark:text-gray-200 font-medium text-xl mb-1">
                                User Email
                            </label>
                            <input
                                type="email"
                                name="userEmail"
                                value={user.email}
                                readOnly
                                required
                                className="w-full pop p-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full pop btn bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-md text-xl mt-3 transition duration-200"
                        >
                            Add Task
                        </button>
                    </form>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default AddTask;
