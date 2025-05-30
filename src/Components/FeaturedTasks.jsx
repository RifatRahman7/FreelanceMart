import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const tasks = [
  {
    id: 1,
    title: "Build a Portfolio Website",
    category: "Web Development",
    budget: "$300 - $500",
    client: "AliceDesigns",
    image: "https://i.ibb.co/Zzt3D0CR/Portfolio-Website-Project-Banner.webp",
    deadline: "2025-06-10",
    description:
      "Create a personal portfolio using React, Tailwind, and modern UI/UX practices. Must include a blog, projects section, and contact form.",
  },
  {
    id: 2,
    title: "Logo Design for Startup",
    category: "Graphic Design",
    budget: "$100 - $200",
    client: "TechNest",
    image: "https://i.ibb.co/KpQyghYQ/colorful-rocket-stars-startup-banner-icon-business-growth-innovation-new-ventures-retro-styled-desig.webp",
    deadline: "2025-06-05",
    description:
      "Design a colorful and modern logo for our tech startup. Must include vector files and responsive versions.",
  },
  {
    id: 3,
    title: "SEO for Blog",
    category: "Marketing",
    budget: "$150 - $250",
    client: "BlogMastery",
    image: "https://i.ibb.co/wrKzHZVL/360-F-455437122-z-HBpo-IMWu-Vbv-Ivqc0fff0-L4q-G9-E0n2-K3.jpg",
    deadline: "2025-06-02",
    description:
      "Optimize a WordPress blog for better search engine ranking. Work includes keyword research, meta descriptions, and backlink analysis.",
  },
  {
    id: 4,
    title: "UI Design for Mobile App",
    category: "UI/UX Design",
    budget: "$250 - $400",
    client: "AppFlow",
    image: "https://i.ibb.co/Gvmd6G5K/mobile-ui-ux-web-banner.jpg",
    deadline: "2025-06-12",
    description:
      "Design intuitive and aesthetic UI for a fitness mobile app. Deliver screens in Figma or Adobe XD.",
  },
  {
    id: 5,
    title: "Product Descriptions Writing",
    category: "Content Writing",
    budget: "$50 - $100",
    client: "ShopEase",
    image: "https://i.ibb.co/5hRsNvJK/images.jpg",
    deadline: "2025-06-01",
    description:
      "Write persuasive product descriptions for 20 e-commerce items. SEO-focused writing preferred.",
  },
  {
    id: 6,
    title: "Landing Page Copywriting",
    category: "Content Writing",
    budget: "$80 - $120",
    client: "QuickStart",
    image: "https://i.ibb.co/N2SFtYT1/Best-Courses-Copywriting-Banner.png",
    deadline: "2025-06-3",
    description:
      "Write compelling copy for a SaaS landing page. Experience with tech products preferred.",
  },
];

const FeaturedTasks = () => {
  // Sort by deadline descending (most recent first)
  const sortedTasks = [...tasks].sort(
    (a, b) => new Date(b.deadline) - new Date(a.deadline)
  );
  const topTasks = sortedTasks.slice(0, 6);
  return (
    <section className="py-16 bg-gradient-to-br from-green-400 via-blue-500 to-indigo-600 text-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="pop text-3xl font-bold text-center mb-10">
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
          {topTasks.map((task) => (
            <SwiperSlide key={task.id}>
              <div className="backdrop-blur-md bg-white/30 rounded-xl p-4 shadow-lg hover:shadow-2xl relative overflow-hidden group hover:scale-105 transition-transform duration-300">
                <img
                  src={task.image}
                  alt={task.title}
                  className="w-full h-40 object-cover rounded-lg mb-4 opacity-80 group-hover:opacity-100 transition"
                />
                <h3 className="pop text-xl font-semibold text-white drop-shadow-md mb-2">
                  {task.title}
                </h3>
                <p className="pop text-sm text-white/90 mb-1">
                  <span className="pop font-medium">Category:</span> {task.category}
                </p>
                <p className="pop text-sm text-white/90 mb-1">
                  <span className="pop font-medium">Budget:</span> {task.budget}
                </p>
                <p className="pop text-sm text-white/90 mb-1">
                  <span className="pop font-medium">Deadline:</span> {task.deadline}
                </p>
                <p className="pop text-sm text-white/90 mb-3">
                  <span className="pop font-medium">Client:</span> {task.client}
                </p>
                <Link
                  to={`/task/${task.id}`}
                  className="pop inline-block bg-white text-blue-600 font-semibold px-4 py-2 rounded-lg shadow-md hover:bg-blue-100 transition"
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