import React from 'react';
import Navbar from './Navbar';
import BannerSlider from './BannerSlider';
import Footer from './Footer';
const Home = () => {
    return (
        <div>
            <Navbar></Navbar>
            <BannerSlider></BannerSlider>
            <Footer></Footer>
        </div>
    );
};

export default Home;