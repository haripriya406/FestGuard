import { useState } from 'react';
import { BookOpen, Upload, Play, Star, Search, Globe, Music, Camera, Film, ScrollText } from 'lucide-react';
import './HeritageSection.css';

const cultures = [
    { id: 1, name: 'Diwali — India', category: 'Festival', year: 'Ancient', icon: '🪔', rating: 4.9, views: '12.4K', desc: 'The festival of lights — rituals, diyas, rangoli patterns and family traditions.', tags: ['Hindu', 'Light', 'Family'] },
    { id: 2, name: 'Hanami — Japan', category: 'Celebration', year: '794 CE', icon: '🌸', rating: 4.8, views: '9.2K', desc: 'Cherry blossom viewing — a centuries-old tradition of appreciating ephemeral beauty.', tags: ['Japanese', 'Nature', 'Art'] },
    { id: 3, name: 'Carnival — Brazil', category: 'Festival', year: '1641', icon: '🎭', rating: 4.7, views: '8.8K', desc: 'Vibrant samba, costumes and parades celebrating cultural fusion and joy.', tags: ['Latin', 'Music', 'Dance'] },
    { id: 4, name: 'Eid Al-Fitr — Arabia', category: 'Religious', year: '624 CE', icon: '🌙', rating: 4.9, views: '11.1K', desc: 'The feast of breaking the fast — prayer, charity, family, and feasting.', tags: ['Islamic', 'Charity', 'Family'] },
    { id: 5, name: 'Songkran — Thailand', category: 'New Year', year: 'Ancient', icon: '💧', rating: 4.6, views: '7.3K', desc: 'Thai New Year water festival — cleansing, renewal and community celebration.', tags: ['Thai', 'Water', 'Renewal'] },
    { id: 6, name: 'Holi — India', category: 'Festival', year: 'Ancient', icon: '🎨', rating: 4.8, views: '10.5K', desc: 'Festival of colours — celebrating spring, love, and the triumph of good over evil.', tags: ['Hindu', 'Color', 'Spring'] },
];

const categories = ['All', 'Festival', 'Celebration', 'Religious', 'New Year'];

const contributionTypes = [
    { icon: <Camera size={20} />, label: 'Photo Archive', desc: 'Upload traditional costume and ritual photos', color: '#8b5cf6' },
    { icon: <Music size={20} />, label: 'Sound Library', desc: 'Record traditional instruments and chants', color: '#ec4899' },
    { icon: <Film size={20} />, label: 'Video Stories', desc: 'Document rituals, dances and ceremonies', color: '#f5a623' },
    { icon: <ScrollText size={20} />, label: 'Written Lore', desc: 'Transcribe oral histories and folk tales', color: '#00d4aa' },
];

export default function HeritageSection() {
    const [search, setSearch] = useState('');
    const [activeFilter, setActiveFilter] = useState('All');
    const [liked, setLiked] = useState({});

    const filtered = cultures.filter(c => {
        const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) ||
            c.desc.toLowerCase().includes(search.toLowerCase());
        const matchFilter = activeFilter === 'All' || c.category === activeFilter;
        return matchSearch && matchFilter;
    });

    const toggleLike = (id) => setLiked(prev => ({ ...prev, [id]: !prev[id] }));

    return (
        <section id="heritage" className="heritage-section">
            <div className="section-inner">
                {/* Header */}
                <div className="section-header">
                    <div className="section-tag tag-purple">
                        <BookOpen size={12} /> Digital Heritage
                    </div>
                    <h2 className="section-title">
                        Preserve & Celebrate <span className="gradient-text-purple">Cultural Legacy</span>
                    </h2>
                    <p className="section-desc">
                        A living digital archive where communities upload stories, rituals, and traditions
                        to keep cultural wisdom alive for future generations.
                    </p>
                </div>

                {/* Search + Filter */}
                <div className="heritage-controls">
                    <div className="search-box">
                        <Search size={16} className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search cultures, traditions, rituals..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            className="search-input"
                        />
                    </div>
                    <div className="filter-pills">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                className={`filter-pill ${activeFilter === cat ? 'active' : ''}`}
                                onClick={() => setActiveFilter(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Culture Cards */}
                <div className="culture-grid">
                    {filtered.map((c) => (
                        <div key={c.id} className="culture-card card">
                            <div className="culture-card-top">
                                <div className="culture-emoji">{c.icon}</div>
                                <div className="culture-meta">
                                    <div className="culture-category">{c.category}</div>
                                    <div className="culture-year">Since {c.year}</div>
                                </div>
                                <button
                                    className={`like-btn ${liked[c.id] ? 'liked' : ''}`}
                                    onClick={() => toggleLike(c.id)}
                                >
                                    ★
                                </button>
                            </div>
                            <div className="culture-name">{c.name}</div>
                            <div className="culture-desc">{c.desc}</div>
                            <div className="culture-tags">
                                {c.tags.map(tag => (
                                    <span key={tag} className="culture-tag">{tag}</span>
                                ))}
                            </div>
                            <div className="culture-footer">
                                <div className="culture-rating">
                                    <Star size={12} fill="#f5a623" color="#f5a623" />
                                    {c.rating}
                                </div>
                                <div className="culture-views">
                                    <Globe size={12} /> {c.views} views
                                </div>
                                <button className="culture-explore-btn">
                                    <Play size={12} /> Explore
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {filtered.length === 0 && (
                    <div className="empty-state">
                        <span style={{ fontSize: 48 }}>🔍</span>
                        <div>No traditions found matching "{search}"</div>
                    </div>
                )}

                {/* Contribute Section */}
                <div className="contribute-section">
                    <div className="contribute-header">
                        <div>
                            <div className="section-tag tag-purple" style={{ marginBottom: 8 }}>
                                <Upload size={12} /> Contribute
                            </div>
                            <h3 className="contribute-title">Share Your Culture With the World</h3>
                            <p className="contribute-desc">
                                Join thousands of cultural guardians preserving tradition through technology.
                            </p>
                        </div>
                        <button className="btn-primary btn-purple">
                            <Upload size={16} /> Upload Heritage
                        </button>
                    </div>

                    <div className="contribution-types">
                        {contributionTypes.map((ct, i) => (
                            <div key={i} className="contribution-type card" style={{ '--ct-color': ct.color }}>
                                <div className="ct-icon" style={{ background: ct.color + '20', color: ct.color }}>
                                    {ct.icon}
                                </div>
                                <div className="ct-label">{ct.label}</div>
                                <div className="ct-desc">{ct.desc}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
