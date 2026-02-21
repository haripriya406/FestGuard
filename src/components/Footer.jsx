import { Github, Heart, Flame, Twitter, Mail } from 'lucide-react';
import './Footer.css';

export default function Footer() {
    return (
        <footer id="about" className="footer">
            <div className="footer-inner">
                <div className="footer-top">
                    <div className="footer-brand">
                        <div className="footer-logo">
                            <Flame size={20} />
                        </div>
                        <div>
                            <div className="footer-name">FestGuard</div>
                            <div className="footer-tagline">Cultural Innovation Platform</div>
                        </div>
                    </div>

                    <p className="footer-about">
                        Built for TinkerHack 2026, FestGuard is a unified platform combining smart festival
                        safety, digital heritage preservation, and eco-friendly celebration guides —
                        making every tradition safer, greener, and more inclusive.
                    </p>

                    <div className="footer-tracks">
                        <div className="track-chip track-orange">🔥 Safety System</div>
                        <div className="track-chip track-purple">📚 Digital Heritage</div>
                        <div className="track-chip track-teal">🌿 Eco Guide</div>
                    </div>
                </div>

                <div className="footer-divider" />

                <div className="footer-bottom">
                    <div className="footer-credit">
                        Made with <Heart size={14} fill="#ff4757" color="#ff4757" /> for TinkerHack 2026
                    </div>
                    <div className="footer-links">
                        <a href="#" className="footer-link"><Github size={16} /> GitHub</a>
                        <a href="#" className="footer-link"><Twitter size={16} /> Twitter</a>
                        <a href="#" className="footer-link"><Mail size={16} /> Contact</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
