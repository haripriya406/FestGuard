import { useState, useEffect } from 'react';
import { AlertTriangle, Leaf, Shield, BookOpen, X, ArrowRight, Sparkles } from 'lucide-react';
import './WelcomePopup.css';

const problems = [
  { icon: '🌍', label: 'Environmental Damage', desc: 'Pollution, plastic waste, air quality degradation' },
  { icon: '🚨', label: 'Safety Risks', desc: 'Fireworks accidents, crowd crushes, emergencies' },
  { icon: '♿', label: 'Accessibility Issues', desc: 'Elderly and disabled individuals face barriers' },
];

const solutions = [
  {
    icon: <Shield size={22} />,
    label: 'Safety System',
    desc: 'Smart fireworks & crowd monitoring with emergency alerts',
    color: 'orange',
    gradient: 'linear-gradient(135deg, #ff6b35, #ff4757)',
  },
  {
    icon: <BookOpen size={22} />,
    label: 'Digital Heritage',
    desc: 'Preserve stories, rituals and cultural knowledge forever',
    color: 'purple',
    gradient: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
  },
  {
    icon: <Leaf size={22} />,
    label: 'Eco-Friendly Guides',
    desc: 'Celebrate traditions the green and sustainable way',
    color: 'teal',
    gradient: 'linear-gradient(135deg, #00d4aa, #00a882)',
  },
];

export default function WelcomePopup({ onClose }) {
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(0); // 0 = problem, 1 = solutions

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
  }, []);

  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 400);
  };

  return (
    <div className={`popup-overlay ${visible ? 'visible' : ''}`}>
      <div className={`popup-card ${visible ? 'visible' : ''}`}>
        {/* Decorative orbs */}
        <div className="popup-orb popup-orb-1" />
        <div className="popup-orb popup-orb-2" />

        <button className="popup-close" onClick={handleClose}>
          <X size={18} />
        </button>

        {step === 0 && (
          <div className="popup-step animate-fadeIn" key="step0">
            <div className="popup-badge">
              <Sparkles size={14} />
              TinkerHack 2026
            </div>

            <h1 className="popup-title">
              Festival Joy,<br />
              <span className="gradient-text-gold">Without the Harm</span>
            </h1>
            <p className="popup-subtitle">
              Cultural festivals unite us — but they come with real challenges
              that we can solve with technology and innovation.
            </p>

            <div className="problem-grid">
              {problems.map((p, i) => (
                <div className="problem-card" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
                  <span className="problem-icon">{p.icon}</span>
                  <div>
                    <div className="problem-label">{p.label}</div>
                    <div className="problem-desc">{p.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <button className="popup-btn-primary" onClick={() => setStep(1)}>
              See Our Solutions <ArrowRight size={16} />
            </button>
          </div>
        )}

        {step === 1 && (
          <div className="popup-step animate-fadeIn" key="step1">
            <div className="popup-badge tag-teal">
              <Sparkles size={14} />
              3 Innovation Tracks
            </div>

            <h2 className="popup-title">
              Choose Your<br />
              <span className="gradient-text-teal">Innovation Track</span>
            </h2>
            <p className="popup-subtitle">
              Explore all three platforms built to make festivals safer, greener, and more inclusive.
            </p>

            <div className="solutions-grid">
              {solutions.map((s, i) => (
                <div
                  className={`solution-card solution-${s.color}`}
                  key={i}
                  style={{ animationDelay: `${i * 0.12}s` }}
                >
                  <div className="solution-icon" style={{ background: s.gradient }}>
                    {s.icon}
                  </div>
                  <div className="solution-label">{s.label}</div>
                  <div className="solution-desc">{s.desc}</div>
                </div>
              ))}
            </div>

            <div className="popup-actions">
              <button className="popup-btn-outline" onClick={() => setStep(0)}>
                ← Back
              </button>
              <button className="popup-btn-primary" onClick={handleClose}>
                Let's Explore! <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
