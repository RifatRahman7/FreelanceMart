import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import BannerSlider from './BannerSlider';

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