import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Activity, Menu, X } from 'lucide-react';
import Button from './Button';
import './Header.css';

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsMenuOpen(false);
    }, [location]);

    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isMenuOpen]);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const isActive = (path: string) => location.pathname === path;

    const navLinks = [
        { to: '/', label: 'Home' },
        { href: '#how-it-works', label: 'About' },
    ];

    return (
        <>
            <header className={`medical-header ${scrolled ? 'scrolled' : ''}`}>
                <div className="container header-container">
                    <Link to="/" className="brand-logo" aria-label="SilentSignal Home">
                        <Activity className="icon-pulse" size={32} strokeWidth={2.5} />
                        <span className="brand-name">SilentSignal</span>
                    </Link>

                    <nav className="desktop-nav" aria-label="Main navigation">
                        {navLinks.map((link) => (
                            link.to ? (
                                <Link
                                    key={link.to}
                                    to={link.to}
                                    className={`nav-link ${isActive(link.to) ? 'active' : ''}`}
                                >
                                    {link.label}
                                </Link>
                            ) : (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    className="nav-link"
                                >
                                    {link.label}
                                </a>
                            )
                        ))}
                        <Button variant="primary" size="sm" as="a" href="/monitor">
                            Start Monitoring
                        </Button>
                    </nav>

                    <button
                        className="mobile-menu-btn"
                        onClick={toggleMenu}
                        aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={isMenuOpen}
                    >
                        {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </header>

            {isMenuOpen && <div className="mobile-overlay" onClick={toggleMenu} />}

            <nav
                className={`mobile-nav ${isMenuOpen ? 'open' : ''}`}
                aria-label="Mobile navigation"
            >
                <div className="mobile-nav-content">
                    {navLinks.map((link) => (
                        link.to ? (
                            <Link
                                key={link.to}
                                to={link.to}
                                className={`mobile-nav-link ${isActive(link.to) ? 'active' : ''}`}
                                onClick={toggleMenu}
                            >
                                {link.label}
                            </Link>
                        ) : (
                            <a
                                key={link.href}
                                href={link.href}
                                className="mobile-nav-link"
                                onClick={toggleMenu}
                            >
                                {link.label}
                            </a>
                        )
                    ))}
                    <div className="mobile-nav-cta">
                        <Button
                            variant="primary"
                            fullWidth
                            as="a"
                            href="/monitor"
                            onClick={toggleMenu}
                        >
                            Start Monitoring
                        </Button>
                    </div>
                </div>
            </nav>
        </>
    );
};

export default Header;