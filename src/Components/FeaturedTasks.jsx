import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const FeaturedTasks = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch('https://freelance-mart-server.vercel.app/tasks/featured')
      .then(res => res.json())
      .then(data => setTasks(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <section className="py-16 bg-gradient-to-br from-green-400 via-blue-500 to-green-500 text-white dark:from-gray-800 dark:via-gray-900 dark:to-gray-950">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="pop text-4xl font-bold text-center mb-10">
          🌟 Featured Tasks
        </h2>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          autoplay={{ delay: 3000 }}
          navigation
          pagination={{ clickable: true }}
        >
          {tasks.map((task) => (
            <SwiperSlide key={task._id}>
              <div className="backdrop-blur-md bg-white/30 dark:bg-gray-700/30 rounded-xl p-4 shadow-lg hover:shadow-2xl relative overflow-hidden group hover:scale-105 transition-transform duration-300">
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
                  <span className="pop font-medium">Client:</span> {task.client}
                </p>
                <Link
                  to={`/task/${task._id}`}
                  className="pop inline-block bg-white text-blue-600 font-semibold px-4 py-2 rounded-lg shadow-md hover:bg-blue-100 transition dark:bg-gray-300 dark:text-blue-700 dark:hover:bg-gray-200"
                >
                  View Task
                </Link>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default FeaturedTasks;
