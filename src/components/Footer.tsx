import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Activity, Heart, Shield, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, ArrowRight } from 'lucide-react';
import './Footer.css';

const Footer: React.FC = () => {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            setSubscribed(true);
            setEmail('');
            setTimeout(() => setSubscribed(false), 3000);
        }
    };

    const quickLinks = [
        { to: '/', label: 'Home' },
        { to: '/monitor', label: 'Self Monitor' },
        { to: '/about', label: 'About Us' },
        { to: '/contact', label: 'Contact' },
    ];

    const legalLinks = [
        { to: '/privacy', label: 'Privacy Policy' },
        { to: '/terms', label: 'Terms of Service' },
        { to: '/cookies', label: 'Cookie Policy' },
        { to: '/disclaimer', label: 'Medical Disclaimer' },
    ];

    const contactInfo = [
        { icon: Phone, text: '+1 (555) 123-4567' },
        { icon: Mail, text: 'support@silentsignal.com' },
        { icon: MapPin, text: 'San Francisco, CA' },
    ];

    const socialLinks = [
        { icon: Facebook, href: '#', label: 'Facebook' },
        { icon: Twitter, href: '#', label: 'Twitter' },
        { icon: Instagram, href: '#', label: 'Instagram' },
        { icon: Linkedin, href: '#', label: 'LinkedIn' },
    ];

    const features = [
        { icon: Shield, text: 'Privacy First' },
        { icon: Heart, text: '24/7 Support' },
        { icon: Activity, text: 'AI Powered' },
    ];

    return (
        <footer className="medical-footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-col footer-brand">
                        <Link to="/" className="brand-logo-footer">
                            <Activity size={32} strokeWidth={2.5} />
                            <span>SilentSignal</span>
                        </Link>
                        <p className="footer-description">
                            Advanced predictive health monitoring powered by AI. Secure, private, and reliable healthcare at your fingertips.
                        </p>
                        <div className="footer-features">
                            {features.map((feature, index) => (
                                <div key={index} className="footer-feature">
                                    <feature.icon size={18} />
                                    <span>{feature.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-heading">Quick Links</h4>
                        <ul className="footer-links">
                            {quickLinks.map((link) => (
                                <li key={link.to}>
                                    <Link to={link.to}>
                                        <ArrowRight size={14} />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-heading">Legal</h4>
                        <ul className="footer-links">
                            {legalLinks.map((link) => (
                                <li key={link.to}>
                                    <Link to={link.to}>
                                        <ArrowRight size={14} />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-heading">Contact Us</h4>
                        <ul className="contact-list">
                            {contactInfo.map((item, index) => (
                                <li key={index}>
                                    <item.icon size={16} />
                                    <span>{item.text}</span>
                                </li>
                            ))}
                        </ul>
                        <div className="social-links">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    className="social-link"
                                    aria-label={social.label}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <social.icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="newsletter-section">
                    <div className="newsletter-content">
                        <div className="newsletter-text">
                            <h4>Stay Updated</h4>
                            <p>Subscribe to our newsletter for health tips and updates</p>
                        </div>
                        <form className="newsletter-form" onSubmit={handleSubscribe}>
                            <div className="input-wrapper">
                                <Mail size={18} className="input-icon" />
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    disabled={subscribed}
                                />
                                <button type="submit" disabled={subscribed}>
                                    {subscribed ? 'Subscribed!' : 'Subscribe'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} SilentSignal Health Systems. All rights reserved.</p>
                    <p className="footer-disclaimer">
                        Medical information provided is for educational purposes only. Always consult with healthcare professionals.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;