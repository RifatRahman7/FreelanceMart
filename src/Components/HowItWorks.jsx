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
    <section className="bg-gradient-to-br from-indigo-600 via-blue-400 to-green-600 py-16 px-4 md:px-8">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl pop md:text-5xl font-extrabold text-white mb-6">How FreelanceMart Works</h2>
        <p className="text-lg pop md:text-xl text-white mb-12 max-w-2xl mx-auto">
          Hiring and working with freelancers made simple in just 3 easy steps.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-gradient-to-tr from-blue-100 to-green-100 p-6 rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-transform duration-300"
            >
              <div className="text-5xl mb-4 text-blue-500 pop">{step.icon}</div>
              <h3 className="text-xl pop font-bold text-gray-800 mb-2">{step.title}</h3>
              <p className="text-gray-600 pop">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
