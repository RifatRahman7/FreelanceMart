import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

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
        image: "https://i.ibb.co/6b8Qw7d/landing-page.jpg",
        deadline: "2025-06-15",
        description:
            "Write compelling copy for a SaaS landing page. Experience with tech products preferred.",
    },

];

const TaskDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const task = tasks.find((t) => t.id === Number(id));

    if (!task) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen">
                <h2 className="text-2xl font-bold text-red-600 mb-4">Task Not Found</h2>
                <button
                    className="px-4 py-2 bg-blue-600 text-white rounded"
                    onClick={() => navigate("/")}
                >
                    Back to Home
                </button>
            </div>
        );
    }

    return (
        <div>
            <Navbar></Navbar>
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
                <p className="pop mb-2 text-gray-700"><span className="font-semibold text-indigo-600">Client:</span> {task.client}</p>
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
            <Footer></Footer>
        </div>
    );
};

export default TaskDetails;
