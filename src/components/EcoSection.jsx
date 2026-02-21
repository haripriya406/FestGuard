import { useState } from 'react';
import { Leaf, CheckCircle, XCircle, ChevronRight, Recycle, Sun, Wind, Droplets, Trash2, TreePine } from 'lucide-react';
import './EcoSection.css';

const festivals = ['Diwali', 'Holi', 'Christmas', 'Eid', 'New Year', 'Navratri'];

const ecoTips = {
    Diwali: [
        { tip: 'Use LED string lights instead of oil diyas', impact: 'high', category: 'Energy', icon: <Sun size={16} /> },
        { tip: 'Buy clay diyas from local artisans (biodegradable)', impact: 'high', category: 'Waste', icon: <Recycle size={16} /> },
        { tip: 'Choose eco-friendly rangoli made with flower petals', impact: 'medium', category: 'Nature', icon: <TreePine size={16} /> },
        { tip: 'Use firecrackers with low sulphur (green crackers)', impact: 'high', category: 'Air', icon: <Wind size={16} /> },
        { tip: 'Send digital greetings instead of paper cards', impact: 'low', category: 'Waste', icon: <Trash2 size={16} /> },
        { tip: 'Use reusable steel plates at family gatherings', impact: 'medium', category: 'Waste', icon: <Recycle size={16} /> },
    ],
    Holi: [
        { tip: 'Use natural colours made from flowers and plants', impact: 'high', category: 'Health', icon: <TreePine size={16} /> },
        { tip: 'Conserve water by using dry colours', impact: 'high', category: 'Water', icon: <Droplets size={16} /> },
        { tip: 'Avoid synthetic chemical dyes', impact: 'high', category: 'Health', icon: <Wind size={16} /> },
        { tip: 'Participate in community cleanup after festivities', impact: 'medium', category: 'Waste', icon: <Recycle size={16} /> },
        { tip: 'Donate excess food to avoid wastage', impact: 'medium', category: 'Food', icon: <Leaf size={16} /> },
        { tip: 'Use biodegradable pichkaris', impact: 'low', category: 'Waste', icon: <Trash2 size={16} /> },
    ],
    Christmas: [
        { tip: 'Buy a real potted tree you can replant after', impact: 'high', category: 'Nature', icon: <TreePine size={16} /> },
        { tip: 'Use LED fairy lights with smart timers', impact: 'high', category: 'Energy', icon: <Sun size={16} /> },
        { tip: 'Wrap gifts in recycled newspaper or fabric', impact: 'medium', category: 'Waste', icon: <Recycle size={16} /> },
        { tip: 'Cook local and seasonal foods', impact: 'medium', category: 'Food', icon: <Leaf size={16} /> },
        { tip: 'Donate unwanted gifts instead of discarding', impact: 'high', category: 'Waste', icon: <Trash2 size={16} /> },
        { tip: 'Use compostable tableware for parties', impact: 'medium', category: 'Waste', icon: <Recycle size={16} /> },
    ],
    Eid: [
        { tip: 'Source meat from ethical, local farms', impact: 'high', category: 'Food', icon: <Leaf size={16} /> },
        { tip: 'Prepare traditional dishes to minimize processed food', impact: 'medium', category: 'Health', icon: <TreePine size={16} /> },
        { tip: 'Send digital invitations and greetings', impact: 'low', category: 'Waste', icon: <Trash2 size={16} /> },
        { tip: 'Use reusable decoration items year after year', impact: 'medium', category: 'Waste', icon: <Recycle size={16} /> },
        { tip: 'Donate excess food to families in need', impact: 'high', category: 'Food', icon: <Leaf size={16} /> },
        { tip: 'Solar lanterns for decorations', impact: 'medium', category: 'Energy', icon: <Sun size={16} /> },
    ],
    'New Year': [
        { tip: 'Choose laser light shows over fireworks', impact: 'high', category: 'Air', icon: <Wind size={16} /> },
        { tip: 'Use public transport or carpool to events', impact: 'high', category: 'Air', icon: <Wind size={16} /> },
        { tip: 'Pick venues with sustainable practices', impact: 'medium', category: 'Energy', icon: <Sun size={16} /> },
        { tip: 'Use biodegradable or recycled party supplies', impact: 'medium', category: 'Waste', icon: <Recycle size={16} /> },
        { tip: 'Set a green resolution for the new year!', impact: 'low', category: 'Mindset', icon: <Leaf size={16} /> },
        { tip: 'Avoid buying single-use plastic balloons', impact: 'high', category: 'Waste', icon: <Trash2 size={16} /> },
    ],
    Navratri: [
        { tip: 'Wear and promote traditional handloom garba outfits', impact: 'high', category: 'Culture', icon: <TreePine size={16} /> },
        { tip: 'Use solar-powered pandal lighting', impact: 'high', category: 'Energy', icon: <Sun size={16} /> },
        { tip: 'Avoid plastic decorations in mandaps', impact: 'medium', category: 'Waste', icon: <Recycle size={16} /> },
        { tip: 'Offer prasad in leaf bowls (dona plates)', impact: 'medium', category: 'Waste', icon: <Leaf size={16} /> },
        { tip: 'Set up water refill stations to avoid plastic bottles', impact: 'high', category: 'Water', icon: <Droplets size={16} /> },
        { tip: 'Compost floral offerings after puja', impact: 'low', category: 'Nature', icon: <TreePine size={16} /> },
    ],
};

const impactColors = { high: '#00d4aa', medium: '#f5a623', low: '#8b5cf6' };
const impactBg = { high: 'rgba(0,212,170,0.1)', medium: 'rgba(245,166,35,0.1)', low: 'rgba(139,92,246,0.1)' };

const footprintItems = [
    { label: 'Plastic Waste', before: 85, after: 20, unit: 'kg', color: '#ff4757' },
    { label: 'CO₂ Emissions', before: 120, after: 35, unit: 'kg', color: '#ff6b35' },
    { label: 'Water Used', before: 500, after: 180, unit: 'L', color: '#00d4aa' },
    { label: 'Energy Saved', before: 0, after: 40, unit: '%', color: '#8b5cf6' },
];

export default function EcoSection() {
    const [selectedFest, setSelectedFest] = useState('Diwali');
    const [completed, setCompleted] = useState({});

    const tips = ecoTips[selectedFest] || [];
    const doneCount = Object.values(completed).filter(Boolean).length;
    const progress = Math.round((doneCount / tips.length) * 100);

    const toggleTip = (i) => setCompleted(prev => ({ ...prev, [selectedFest + i]: !prev[selectedFest + i] }));

    return (
        <section id="eco" className="eco-section">
            <div className="section-inner">
                <div className="section-header">
                    <div className="section-tag tag-teal">
                        <Leaf size={12} /> Eco-Friendly Guide
                    </div>
                    <h2 className="section-title">
                        Celebrate <span className="gradient-text-teal">Without the Footprint</span>
                    </h2>
                    <p className="section-desc">
                        Personalized eco-tips for every major cultural festival — reduce waste,
                        conserve resources, and protect the planet while keeping traditions alive.
                    </p>
                </div>

                {/* Festival selector */}
                <div className="fest-selector">
                    {festivals.map((f) => (
                        <button
                            key={f}
                            className={`fest-btn ${selectedFest === f ? 'active' : ''}`}
                            onClick={() => { setSelectedFest(f); setCompleted({}); }}
                        >
                            {f}
                        </button>
                    ))}
                </div>

                <div className="eco-grid">
                    {/* Tips Column */}
                    <div className="eco-tips-col">
                        <div className="tips-header">
                            <h3 className="tips-title">
                                🌿 {selectedFest} Eco Guide
                            </h3>
                            <div className="tips-progress-badge">
                                {doneCount}/{tips.length} completed
                            </div>
                        </div>

                        {/* Progress bar */}
                        <div className="tips-progress-bar">
                            <div
                                className="tips-progress-fill"
                                style={{ width: progress + '%' }}
                            />
                        </div>

                        <div className="tips-list">
                            {tips.map((tip, i) => {
                                const key = selectedFest + i;
                                const done = completed[key];
                                return (
                                    <button
                                        key={key}
                                        className={`tip-item ${done ? 'done' : ''}`}
                                        onClick={() => toggleTip(i)}
                                    >
                                        <div className="tip-icon-wrap">
                                            {done ? <CheckCircle size={18} color="#00d4aa" /> : <div className="tip-dot" />}
                                        </div>
                                        <div className="tip-body">
                                            <div className="tip-text">{tip.tip}</div>
                                            <div className="tip-meta">
                                                <span
                                                    className="tip-impact"
                                                    style={{
                                                        color: impactColors[tip.impact],
                                                        background: impactBg[tip.impact]
                                                    }}
                                                >
                                                    {tip.impact} impact
                                                </span>
                                                <span className="tip-category">{tip.category}</span>
                                            </div>
                                        </div>
                                        <span style={{ color: impactColors[tip.impact], opacity: 0.6 }}>
                                            {tip.icon}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>

                        {progress === 100 && (
                            <div className="tips-done-banner">
                                🎉 Outstanding! You're a certified Eco Celebrator!
                            </div>
                        )}
                    </div>

                    {/* Footprint Column */}
                    <div className="eco-footprint-col">
                        <div className="footprint-card card">
                            <div className="card-header">
                                <div className="card-title">
                                    <Recycle size={16} style={{ color: '#00d4aa' }} />
                                    Eco Impact Calculator
                                </div>
                                <span className="footprint-subtitle">Before vs After Guide</span>
                            </div>

                            <div className="footprint-list">
                                {footprintItems.map((item, i) => (
                                    <div key={i} className="footprint-item">
                                        <div className="footprint-labels">
                                            <span className="footprint-label">{item.label}</span>
                                            <div className="footprint-values">
                                                <span className="before-val">{item.before}{item.unit}</span>
                                                <ChevronRight size={12} style={{ color: item.color }} />
                                                <span className="after-val" style={{ color: item.color }}>
                                                    {item.after}{item.unit}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="footprint-bar-group">
                                            <div className="footprint-bar-wrap">
                                                <div className="footprint-bar red" style={{ width: '100%' }} />
                                            </div>
                                            <div className="footprint-bar-wrap">
                                                <div
                                                    className="footprint-bar green"
                                                    style={{
                                                        width: (item.after / item.before * 100) + '%',
                                                        background: item.color
                                                    }}
                                                />
                                            </div>
                                        </div>
                                        <div className="footprint-reduction">
                                            <span style={{ color: item.color }}>
                                                ↓ {Math.round((1 - item.after / item.before) * 100)}% reduction
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Eco Score */}
                        <div className="eco-score-card card">
                            <div className="eco-score-label">Your Eco Score</div>
                            <div className="eco-score-ring">
                                <svg viewBox="0 0 80 80" className="score-svg">
                                    <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
                                    <circle
                                        cx="40" cy="40" r="34" fill="none"
                                        stroke="#00d4aa" strokeWidth="6"
                                        strokeLinecap="round"
                                        strokeDasharray={`${2 * Math.PI * 34}`}
                                        strokeDashoffset={`${2 * Math.PI * 34 * (1 - progress / 100)}`}
                                        transform="rotate(-90 40 40)"
                                        style={{ transition: 'stroke-dashoffset 0.6s ease' }}
                                    />
                                </svg>
                                <div className="score-center">
                                    <div className="score-number">{progress}</div>
                                    <div className="score-pct">%</div>
                                </div>
                            </div>
                            <div className="score-desc">
                                {progress === 0 ? 'Start checking eco tips!' :
                                    progress < 40 ? 'Good start, keep going!' :
                                        progress < 70 ? 'Great eco effort! 🌱' :
                                            progress < 100 ? 'Almost there! 🌿' :
                                                'Eco Champion! 🏆'}
                            </div>
                            <div className="eco-badges">
                                {['♻️', '🌿', '☀️', '💧'].map((b, i) => (
                                    <div
                                        key={i}
                                        className={`eco-badge ${progress >= (i + 1) * 25 ? 'earned' : ''}`}
                                        title={`Earn at ${(i + 1) * 25}% complete`}
                                    >
                                        {b}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
