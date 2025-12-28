import React from 'react';
import { ArrowRight, Shield, Users, CheckCircle } from 'lucide-react';
import Button from '../Button';
import './CTA.css';

const CTA: React.FC = () => {
    const stats = [
        { icon: Shield, value: 'Privacy First', label: 'Your Data Never Leaves Your Device' },
        { icon: CheckCircle, value: 'No Sign-up', label: 'Start Monitoring Instantly' },
        { icon: Users, value: 'Free to Use', label: 'No Hidden Costs' },
    ];

    return (
        <section className="cta-section">
            <div className="container cta-container">
                <div className="cta-content">
                    <h2 className="cta-title">Start Monitoring Your Health Today</h2>
                    <p className="cta-description">
                        Join thousands of users who trust SilentSignal for their daily health checks.
                        Experience AI-powered health monitoring right from your browser.
                        No downloads, no sign-up, completely private and secure.
                    </p>

                    <div className="cta-action">
                        <Button
                            variant="primary"
                            size="lg"
                            as="a"
                            href="/monitor"
                            className="cta-button"
                        >
                            Launch Monitor
                            <ArrowRight size={20} />
                        </Button>
                    </div>

                    <div className="cta-stats">
                        {stats.map((stat, index) => (
                            <div key={index} className="cta-stat">
                                <stat.icon size={24} />
                                <div className="stat-content">
                                    <div className="stat-value">{stat.value}</div>
                                    <div className="stat-label">{stat.label}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="cta-background">
                <div className="cta-pattern"></div>
            </div>
        </section>
    );
};

export default CTA;