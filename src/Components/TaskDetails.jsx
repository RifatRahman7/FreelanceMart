import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Loader from "./Loader";
import { Helmet } from "react-helmet";

const TaskDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);

  useEffect(() => {
    fetch(`https://freelance-mart-server.vercel.app/tasks/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setTask(data);
      })
      .catch((err) => console.error("Error fetching task:", err));
  }, [id]);

  if (!task) {
    return (
      <div>
        <Helmet>
          <title>Freelance-Mart-Task-Details</title>
        </Helmet>
        <Navbar />
        <div>
          <Loader />
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-tr from-indigo-500 via-green-400 to-blue-400 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Helmet>
        <title>Freelance-Mart-Task-Details</title>
      </Helmet>
      <Navbar />
      <div className="max-w-2xl mx-auto p-6 mt-10 mb-10 bg-white dark:bg-gray-800 shadow-xl rounded-2xl border border-blue-300 dark:border-gray-700">
        <img
          src={task.image}
          alt={task.title}
          className="w-full h-60 object-cover rounded-xl mb-6 shadow-md hover:scale-105 transition-transform duration-300"
        />
        <h1 className="pop text-3xl font-bold mb-4 text-blue-800 dark:text-blue-300 drop-shadow-sm">
          {task.title}
        </h1>
        <p className="pop mb-2 text-gray-700 dark:text-gray-300">
          <span className="font-semibold text-blue-600 dark:text-blue-400">Category:</span> {task.category}
        </p>
        <p className="pop mb-2 text-gray-700 dark:text-gray-300">
          <span className="font-semibold text-green-600 dark:text-green-400">Budget:</span> {task.budget}
        </p>
        <p className="pop mb-2 text-gray-700 dark:text-gray-300">
          <span className="font-semibold text-green-600 dark:text-green-400">Deadline:</span> {task.deadline}
        </p>
        <p className="pop mb-2 text-gray-700 dark:text-gray-300">
          <span className="font-semibold text-indigo-600 dark:text-indigo-400">Client:</span> {task.userName}
        </p>
        <p className="pop mb-6 text-gray-800 dark:text-gray-200">
          <span className="font-semibold text-purple-600 dark:text-purple-400">Description:</span> {task.description}
        </p>
        <div className="flex gap-4">
          <button
            className="pop btn px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition hover:scale-105"
            onClick={() => navigate(-1)}
          >
            Previous page
          </button>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default TaskDetails;
