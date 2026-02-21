import { useState, useEffect } from 'react';
import { Menu, X, Flame } from 'lucide-react';
import './Navbar.css';

const navLinks = [
    { href: '#hero', label: 'Home' },
    { href: '#safety', label: 'Safety' },
    { href: '#heritage', label: 'Heritage' },
    { href: '#eco', label: 'Eco Guide' },
    { href: '#about', label: 'About' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [active, setActive] = useState('#hero');

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 30);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const handleNav = (href) => {
        setActive(href);
        setMenuOpen(false);
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="navbar-inner">
                <div className="navbar-brand" onClick={() => handleNav('#hero')}>
                    <div className="brand-icon">
                        <Flame size={18} />
                    </div>
                    <span className="brand-text">Fest<span>Guard</span></span>
                </div>

                <ul className="navbar-links">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <button
                                className={`nav-link ${active === link.href ? 'active' : ''}`}
                                onClick={() => handleNav(link.href)}
                            >
                                {link.label}
                            </button>
                        </li>
                    ))}
                </ul>

                <button className="nav-cta" onClick={() => handleNav('#safety')}>
                    Get Started
                </button>

                <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
                    {menuOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>

            {/* Mobile */}
            <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
                {navLinks.map((link) => (
                    <button
                        key={link.href}
                        className={`mobile-link ${active === link.href ? 'active' : ''}`}
                        onClick={() => handleNav(link.href)}
                    >
                        {link.label}
                    </button>
                ))}
            </div>
        </nav>
    );
}
