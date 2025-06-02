import React from 'react';

const WhyChooseUs = () => {
  return (
    <section className="bg-gradient-to-br from-blue-500 via-green-500 to-indigo-600 text-white dark:from-gray-800 dark:via-gray-900 dark:to-gray-950 py-16 px-4 md:px-8">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="pop text-4xl md:text-5xl font-extrabold mb-6 dark:text-white">
          Why Choose FreelanceMart?
        </h2>
        <p className="pop text-lg md:text-xl mb-12 max-w-3xl mx-auto dark:text-gray-300">
          Discover why thousands of freelancers and businesses trust FreelanceMart for connecting top talent with great opportunities.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          
          <div className="bg-gradient-to-tr from-blue-100 to-green-100 text-gray-800 dark:from-gray-700 dark:to-gray-800 dark:text-white rounded-2xl p-6 shadow-lg hover:scale-105 transition-transform duration-300">
            <div className="pop text-4xl mb-4 text-blue-600 dark:text-blue-400">💼</div>
            <h3 className="pop text-xl font-bold mb-2">Verified Projects</h3>
            <p className='pop'>We handpick and verify every task posted, ensuring quality clients and fair budgets.</p>
          </div>

          <div className="bg-gradient-to-tr from-blue-100 to-green-100 text-gray-800 dark:from-gray-700 dark:to-gray-800 dark:text-white rounded-2xl p-6 shadow-lg hover:scale-105 transition-transform duration-300">
            <div className="pop text-4xl mb-4 text-green-600 dark:text-green-400">🔒</div>
            <h3 className="pop text-xl font-bold mb-2">Secure Payments</h3>
            <p className='pop'>Get paid securely through our escrow system. Payments are released once milestones are met.</p>
          </div>

          <div className="bg-gradient-to-tr from-blue-100 to-green-100 text-gray-800 dark:from-gray-700 dark:to-gray-800 dark:text-white rounded-2xl p-6 shadow-lg hover:scale-105 transition-transform duration-300">
            <div className="pop text-4xl mb-4 text-blue-600 dark:text-indigo-400">⚡</div>
            <h3 className="pop text-xl font-bold mb-2">Fast Hiring</h3>
            <p className='pop'>Clients and freelancers connect faster with our smart-matching and instant messaging system.</p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
