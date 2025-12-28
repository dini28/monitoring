import React from 'react';
import { Camera, Brain, Activity, ShieldCheck } from 'lucide-react';
import './Features.css';

const Features: React.FC = () => {
    const features = [
        {
            icon: Camera,
            title: 'Contactless Vitals',
            description: 'No wearables needed. Our advanced computer vision analyzes subtle changes in facial skin color to estimate heart rate.',
            color: '#007bff',
        },
        {
            icon: Brain,
            title: 'AI Analysis',
            description: 'Real-time processing locally on your device ensuring immediate feedback and zero latency.',
            color: '#6f42c1',
        },
        {
            icon: Activity,
            title: 'Emergency Alerts',
            description: 'Automatic SOS triggering when critical anomalies or distress signals (like rapid blinking) are detected.',
            color: '#dc3545',
        },
        {
            icon: ShieldCheck,
            title: 'Privacy First',
            description: 'Your video feed never leaves your device. Only encrypted data points are transmitted for analysis.',
            color: '#28a745',
        },
    ];

    return (
        <section id="how-it-works" className="features-section">
            <div className="container">
                <div className="features-header">
                    <span className="features-badge">Features</span>
                    <h2 className="section-title">Why Choose SilentSignal?</h2>
                    <p className="section-subtitle">
                        Advanced health monitoring technology that puts your privacy and convenience first
                    </p>
                </div>

                <div className="features-grid">
                    {features.map((feature, index) => (
                        <div key={index} className="feature-card">
                            <div className="feature-number">{String(index + 1).padStart(2, '0')}</div>
                            <div
                                className="feature-icon-wrapper"
                                style={{ background: `${feature.color}15` }}
                            >
                                <feature.icon
                                    className="feature-icon"
                                    size={32}
                                    style={{ color: feature.color }}
                                />
                            </div>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-description">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;