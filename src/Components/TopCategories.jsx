import React from 'react';

const TopCategories = () => {
  const categories = [
    { name: "Web Development", icon: "🌐", color: "text-blue-600 dark:text-blue-400" },
    { name: "Graphic Design", icon: "🎨", color: "text-green-600 dark:text-green-400" },
    { name: "Content Writing", icon: "✍️", color: "text-blue-500 dark:text-blue-300" },
    { name: "Digital Marketing", icon: "📈", color: "text-green-500 dark:text-green-300" },
    { name: "UI/UX Design", icon: "📱", color: "text-blue-700 dark:text-indigo-300" },
    { name: "Video Editing", icon: "🎬", color: "text-green-700 dark:text-emerald-300" },
  ];

  return (
    <section className="bg-gradient-to-br from-green-500 via-indigo-600 to-blue-400 dark:from-gray-800 dark:via-gray-900 dark:to-gray-950 py-16 px-4 md:px-8">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="pop text-4xl md:text-5xl font-extrabold text-white dark:text-white mb-6">
          Explore Top Categories
        </h2>
        <p className="pop text-lg md:text-xl text-white dark:text-gray-300 mb-10">
          Discover the most in-demand freelance services available on FreelanceMart.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
          {categories.map((cat, index) => (
            <div
              key={index}
              className="flex flex-col items-center bg-gradient-to-tr from-blue-100 to-green-100 dark:from-gray-700 dark:to-gray-800 p-4 rounded-xl shadow hover:scale-105 transition-transform duration-300"
            >
              <div className={`text-4xl pop mb-2 ${cat.color}`}>{cat.icon}</div>
              <p className="text-md pop font-semibold text-gray-700 dark:text-white">
                {cat.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopCategories;
