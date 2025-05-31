import React from 'react';
import Navbar from './Navbar';
import BannerSlider from './BannerSlider';
import Footer from './Footer';
import FeaturedTasks from './FeaturedTasks';
import WhyChooseUs from './WhyChooseUs';
import TopCategories from './TopCategories';
import HowItWorks from './HowItWorks';
const Home = () => {
    return (
        <div>
            <Navbar></Navbar>
            <BannerSlider></BannerSlider>
            <FeaturedTasks></FeaturedTasks>
            <WhyChooseUs></WhyChooseUs>
            <TopCategories></TopCategories>
            <HowItWorks></HowItWorks>
            <Footer></Footer>
        </div>
    );
};

export default Home;