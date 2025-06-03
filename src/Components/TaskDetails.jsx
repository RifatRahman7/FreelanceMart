import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Loader from "./Loader";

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
        <Navbar />
        <div>
            <Loader></Loader>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <div className="max-w-2xl mx-auto p-6 bg-gradient-to-br from-blue-100 via-white to-green-100 shadow-xl rounded-2xl mt-10 mb-10 border border-blue-300">
        <img
          src={task.image}
          alt={task.title}
          className="w-full h-60 object-cover rounded-xl mb-6 shadow-md hover:scale-105 transition-transform duration-300"
        />
        <h1 className="pop text-3xl font-bold mb-4 text-blue-800 drop-shadow-sm">{task.title}</h1>
        <p className="pop mb-2 text-gray-700"><span className="font-semibold text-blue-600">Category:</span> {task.category}</p>
        <p className="pop mb-2 text-gray-700"><span className="font-semibold text-green-600">Budget:</span> {task.budget}</p>
        <p className="pop mb-2 text-gray-700"><span className="font-semibold text-green-600">Deadline:</span> {task.deadline}</p>
        <p className="pop mb-2 text-gray-700"><span className="font-semibold text-indigo-600">Client:</span> {task.userName}</p>
        <p className="pop mb-6 text-gray-800"><span className="font-semibold text-purple-600">Description:</span> {task.description}</p>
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
