import React from 'react';
import Hero from '../components/home/Hero';
import TrustBar from '../components/home/TrustBar';
import Features from '../components/home/Features';
import CTA from '../components/home/CTA';
import './Home.css';

const Home: React.FC = () => {
    return (
        <div className="home-page">
            <Hero />
            <TrustBar />
            <Features />
            <CTA />
        </div>
    );
};

export default Home;
