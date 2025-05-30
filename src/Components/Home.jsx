import React from 'react';
import Navbar from './Navbar';
import BannerSlider from './BannerSlider';
import Footer from './Footer';
import FeaturedTasks from './FeaturedTasks';
const Home = () => {
    return (
        <div>
            <Navbar></Navbar>
            <BannerSlider></BannerSlider>
            <FeaturedTasks></FeaturedTasks>
            <Footer></Footer>
        </div>
    );
};

export default Home;