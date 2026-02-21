import { useEffect, useRef } from 'react';
import { ArrowRight, Shield, Leaf, BookOpen, ChevronDown } from 'lucide-react';
import './HeroSection.css';

const stats = [
    { value: '3', label: 'Innovation Tracks', suffix: '' },
    { value: '10K', label: 'Lives Protected', suffix: '+' },
    { value: '60', label: 'Less Waste', suffix: '%' },
];

const features = [
    {
        icon: <Shield size={20} />,
        title: 'Safety System',
        desc: 'Real-time fireworks & crowd monitoring',
        color: '#ff6b35',
        href: '#safety',
    },
    {
        icon: <BookOpen size={20} />,
        title: 'Digital Heritage',
        desc: 'Preserve culture for generations',
        color: '#8b5cf6',
        href: '#heritage',
    },
    {
        icon: <Leaf size={20} />,
        title: 'Eco-Friendly',
        desc: 'Celebrate sustainably',
        color: '#00d4aa',
        href: '#eco',
    },
];

export default function HeroSection() {
    const particlesRef = useRef(null);

    useEffect(() => {
        const container = particlesRef.current;
        if (!container) return;

        const createParticle = () => {
            const p = document.createElement('div');
            p.className = 'hero-particle';
            p.style.left = Math.random() * 100 + '%';
            p.style.animationDelay = Math.random() * 3 + 's';
            p.style.animationDuration = (3 + Math.random() * 4) + 's';
            p.style.setProperty('--dx', (Math.random() - 0.5) * 80 + 'px');
            const colors = ['#f5a623', '#00d4aa', '#8b5cf6', '#ff6b35'];
            p.style.background = colors[Math.floor(Math.random() * colors.length)];
            container.appendChild(p);
            setTimeout(() => p.remove(), 7000);
        };

        const interval = setInterval(createParticle, 400);
        return () => clearInterval(interval);
    }, []);

    const scrollTo = (href) => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="hero" className="hero-section">
            {/* Animated background */}
            <div className="hero-bg">
                <div className="hero-orb hero-orb-1" />
                <div className="hero-orb hero-orb-2" />
                <div className="hero-orb hero-orb-3" />
                <div className="hero-grid" />
            </div>

            <div ref={particlesRef} className="hero-particles" />

            <div className="hero-content">
                <div className="hero-badge animate-fadeIn">
                    🎊 TinkerHack 2026 &nbsp;·&nbsp; Cultural Innovation Challenge
                </div>

                <h1 className="hero-title animate-fadeIn" style={{ animationDelay: '0.1s' }}>
                    Celebrate Festivals
                    <br />
                    <span className="gradient-text-gold">Smarter, Safer</span>
                    <br />
                    & <span className="gradient-text-teal">Greener</span>
                </h1>

                <p className="hero-desc animate-fadeIn" style={{ animationDelay: '0.2s' }}>
                    Three powerful platforms designed to protect lives, preserve culture,
                    and protect our planet — all while keeping the joy of traditions alive.
                </p>

                <div className="hero-actions animate-fadeIn" style={{ animationDelay: '0.3s' }}>
                    <button className="btn-primary btn-gold" onClick={() => scrollTo('#safety')}>
                        Explore Solutions <ArrowRight size={16} />
                    </button>
                    <button className="btn-primary btn-outline" onClick={() => scrollTo('#about')}>
                        Learn More
                    </button>
                </div>

                {/* Stats */}
                <div className="hero-stats animate-fadeIn" style={{ animationDelay: '0.4s' }}>
                    {stats.map((s, i) => (
                        <div key={i} className="hero-stat">
                            <div className="stat-value">
                                {s.value}<span className="stat-suffix">{s.suffix}</span>
                            </div>
                            <div className="stat-label">{s.label}</div>
                        </div>
                    ))}
                </div>

                {/* Feature pills */}
                <div className="hero-features animate-fadeIn" style={{ animationDelay: '0.5s' }}>
                    {features.map((f, i) => (
                        <button
                            key={i}
                            className="hero-feature-pill"
                            style={{ '--accent': f.color }}
                            onClick={() => scrollTo(f.href)}
                        >
                            <span className="feature-pill-icon" style={{ color: f.color }}>
                                {f.icon}
                            </span>
                            <div>
                                <div className="feature-pill-title">{f.title}</div>
                                <div className="feature-pill-desc">{f.desc}</div>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            <button className="hero-scroll-hint" onClick={() => scrollTo('#safety')}>
                <ChevronDown size={20} />
            </button>
        </section>
    );
}
