import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { useNavigate } from 'react-router-dom'; // Add this import
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const slides = [
  {
    title: 'Find Freelance Jobs Fast',
    description: 'Browse thousands of tasks posted by clients and start earning today.',
    button: 'Browse Tasks',
    path: '/browse-task',
    image: 'https://i.ibb.co/7d0YBMdP/best-freelance-websites.png',
  },
  {
    title: 'Post Your Project Easily',
    description: 'Need help with your work? Post your task and get bids from top freelancers.',
    button: 'Post a Task',
    path: '/add-task',
    image: 'https://i.ibb.co/xqRTLPQD/post-banner.webp',
  },
  {
    title: 'Secure & Fast Payments',
    description: 'FreelanceMart ensures timely and secure payments for all your projects.',
    button: 'Learn More',
    path: '/about',
    image: 'https://i.ibb.co/673MsjjJ/banner1.jpg',
  },
];

const BannerSlider = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full pop">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        autoplay={{ delay: 4000 }}
        pagination={{ clickable: true }}
        navigation
        loop
        className="h-[500px] md:h-[600px]"
      >
        {slides.map((slide, idx) => (
          <SwiperSlide key={idx}>
            <div
              className="pop h-full bg-cover bg-center flex flex-col justify-center items-start text-left px-6 md:px-20"
              style={{
                backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.6), rgba(0,0,0,0.2)), url(${slide.image})`,
              }}
            >
              <div className="max-w-xl text-white">
                <h2 className="pop text-3xl md:text-5xl font-extrabold mb-4">{slide.title}</h2>
                <p className="pop text-lg md:text-xl mb-6">{slide.description}</p>
                <button
                  className="bg-blue-600 btn hover:bg-blue-800 text-white pop py-3 px-6 rounded-lg font-semibold transition duration-200"
                  onClick={() => navigate(slide.path)}
                >
                  {slide.button}
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default BannerSlider;