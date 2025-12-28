import React from 'react';
import { Shield, Zap, Lock, Clock } from 'lucide-react';
import './TrustBar.css';

const TrustBar: React.FC = () => {
    const trustItems = [
        {
            icon: Lock,
            title: '100% Private',
            description: 'All processing happens on your device',
        },
        {
            icon: Zap,
            title: 'Instant Results',
            description: 'Real-time analysis with zero latency',
        },
        {
            icon: Shield,
            title: 'Secure & Safe',
            description: 'No data stored or transmitted',
        },
        {
            icon: Clock,
            title: 'Always Available',
            description: 'Monitor your health anytime, anywhere',
        },
    ];

    return (
        <section className="trust-bar">
            <div className="container trust-container">
                {trustItems.map((item, index) => (
                    <div key={index} className="trust-item">
                        <div className="trust-icon-wrapper">
                            <item.icon size={24} className="trust-icon" />
                        </div>
                        <div className="trust-content">
                            <span className="trust-title">{item.title}</span>
                            <span className="trust-description">{item.description}</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default TrustBar;