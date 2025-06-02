import React from 'react';

const HowItWorks = () => {
  const steps = [
    {
      title: "1. Post a Task",
      description: "Describe what you need done and set your budget. We'll help you reach the right freelancers instantly.",
      icon: "📝",
    },
    {
      title: "2. Choose a Freelancer",
      description: "Review proposals, check ratings, and chat with freelancers before hiring the best fit for your project.",
      icon: "🤝",
    },
    {
      title: "3. Get It Done",
      description: "Collaborate easily, track progress, and pay securely once the work is completed to your satisfaction.",
      icon: "🚀",
    },
  ];

  return (
    <section className="bg-gradient-to-br from-indigo-600 via-blue-400 to-green-600 dark:from-gray-800 dark:via-gray-900 dark:to-gray-950 py-16 px-4 md:px-8">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl pop font-extrabold text-white dark:text-white mb-6">
          How FreelanceMart Works
        </h2>
        <p className="text-lg md:text-xl pop text-white dark:text-gray-300 mb-12 max-w-2xl mx-auto">
          Hiring and working with freelancers made simple in just 3 easy steps.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-gradient-to-tr from-blue-100 to-green-100 dark:from-gray-700 dark:to-gray-800 p-6 rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-transform duration-300"
            >
              <div className="text-5xl mb-4 pop text-blue-500 dark:text-blue-300">{step.icon}</div>
              <h3 className="text-xl pop font-bold text-gray-800 dark:text-white mb-2">
                {step.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 pop">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
