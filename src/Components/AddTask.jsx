import React, { useContext } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
// import { data } from "react-router";
import { toast } from "react-toastify";
import { AuthContext } from "../Provider/AuthProvider";

const AddTask = () => {
    const { user}=useContext(AuthContext);
//   const [formData, setFormData] = useState({
//     title: "",
//     category: "",
//     description: "",
//     deadline: "",
//     budget: "",
//     userName: "",
//     userEmail: "",
//   });

  const categories = [
    "Web Development",
    "Graphic Design",
    "Content Writing",
    "Marketing",
    "UI/UX Design",
    "Video Editing",
  ];

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    //  backend/Firebase submission logic
    const form= e.target;
    const formData = new FormData(form);
    const newTask= Object.fromEntries(formData.entries());
    console.log("Submitted Task:", formData);
    fetch('http://localhost:3000/tasks', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(newTask),
    })

    .then(response => response.json())
    .then(data => {
        if(data.insertedId){
            toast.success("Task added successfully!");
            form.reset();
        }
    })
  };

  return (
    <div>
        <Navbar></Navbar>
        <div className="min-h-screen bg-gradient-to-tr from-indigo-500 via-green-400 to-blue-400 flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-3xl pop font-bold text-center text-gray-800 mb-6">Add a New Task</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block pop text-gray-700 font-medium mb-1 text-xl">Task Title</label>
            <input
              type="text"
              name="title"
              required
            //   value={formData.title}
            //   onChange={handleChange}
              className="w-full pop p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
              placeholder="Enter task title"
            />
          </div>

          <div>
            <label className="block pop text-gray-700 font-medium text-xl mb-1">Category</label>
            <select
              name="category"
            //   value={formData.category}
            //   onChange={handleChange}
              className="w-full pop p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block pop text-gray-700 font-medium text-xl mb-1">Description</label>
            <textarea
              name="description"
            //   value={formData.description}
            //   onChange={handleChange}
              rows="4"
              required
              className="w-full pop p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
              placeholder="Describe what needs to be done..."
            />
          </div>

          <div>
            <label className="block pop text-gray-700 font-medium text-xl mb-1">Deadline</label>
            <input
              type="date"
              name="deadline"
            //   value={formData.deadline}
            //   onChange={handleChange}
              required
              className="w-full pop p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>

          <div>
            <label className="block pop text-gray-700 font-medium text-xl mb-1">Budget</label>
            <input
              type="text"
              name="budget"
            //   value={formData.budget}
            //   onChange={handleChange}
              required
              className="w-full pop p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
              placeholder="$100 - $500"
            />
          </div>

          <div>
            <label className="block pop text-gray-700 font-medium text-xl mb-1">User Name</label>
            <input
              type="text"
              name="userName"
              value={user.displayName}
              readOnly
            //   onChange={handleChange}
              required
              className="w-full pop p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="block pop text-gray-700 font-medium text-xl mb-1">User Email</label>
            <input
              type="email"
              name="userEmail"
               value={user.email}
               readOnly
            //   onChange={handleChange}
              required
              className="w-full pop p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
              placeholder="Enter your email"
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
        <Footer></Footer>
    </div>
  );
};

export default AddTask;
