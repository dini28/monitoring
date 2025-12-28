import React from 'react';
import { Activity, Heart, Shield, Zap } from 'lucide-react';
import Button from '../Button';
import './Hero.css';

const Hero: React.FC = () => {
    const features = [
        { icon: Activity, text: 'Real-time Vitals Monitoring' },
        { icon: Shield, text: 'Privacy-First Technology' },
        { icon: Zap, text: 'Instant AI Analysis' },
    ];

    return (
        <section className="hero">
            <div className="container hero-container">
                <div className="hero-content">
                    <h1 className="hero-title">
                        Advanced Health Monitoring
                        <span className="hero-highlight"> at Your Fingertips</span>
                    </h1>

                    <p className="hero-subtitle">
                        Secure, AI-powered vitals monitoring using just your device's camera.
                        Real-time analysis for instant peace of mind.
                    </p>

                    <div className="hero-features">
                        {features.map((feature, index) => (
                            <div key={index} className="hero-feature-item">
                                <feature.icon size={20} />
                                <span>{feature.text}</span>
                            </div>
                        ))}
                    </div>

                    <div className="hero-actions">
                        <Button
                            variant="primary"
                            size="lg"
                            as="a"
                            href="/monitor"
                        >
                            Start Monitoring Now
                        </Button>
                        <Button
                            variant="outline"
                            size="lg"
                            as="a"
                            href="#how-it-works"
                        >
                            Learn More
                        </Button>
                    </div>

                    <p className="hero-disclaimer">
                        No installation required • Works on any device • 100% Private
                    </p>
                </div>

                <div className="hero-visual">
                    <div className="medical-card pulse-card">
                        <div className="card-header">
                            <Heart className="card-icon" />
                            <span>Heart Rate</span>
                        </div>
                        <div className="card-value">72</div>
                        <div className="card-unit">BPM</div>
                        <div className="pulse-indicator">
                            <div className="pulse-wave"></div>
                        </div>
                    </div>

                    <div className="medical-card pressure-card">
                        <div className="card-header">
                            <Activity className="card-icon" />
                            <span>Blood Pressure</span>
                        </div>
                        <div className="card-value">120/80</div>
                        <div className="card-unit">mmHg</div>
                        <div className="status-badge status-normal">Normal</div>
                    </div>

                    <div className="medical-card oxygen-card">
                        <div className="card-header">
                            <Zap className="card-icon" />
                            <span>Blood Oxygen</span>
                        </div>
                        <div className="card-value">98%</div>
                        <div className="card-unit">SpO₂</div>
                        <div className="progress-ring">
                            <svg viewBox="0 0 36 36">
                                <path
                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                    fill="none"
                                    stroke="#e0e0e0"
                                    strokeWidth="3"
                                />
                                <path
                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                    fill="none"
                                    stroke="#4caf50"
                                    strokeWidth="3"
                                    strokeDasharray="98, 100"
                                />
                            </svg>
                        </div>
                    </div>


                </div>
            </div>

            <div className="hero-background">
                <div className="gradient-orb orb-1"></div>
                <div className="gradient-orb orb-2"></div>
                <div className="gradient-orb orb-3"></div>
            </div>
        </section>
    );
};

export default Hero;