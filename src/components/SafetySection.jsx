import { useState, useEffect, useRef } from 'react';
import {
    Shield, AlertTriangle, Users, Radio, Bell, MapPin,
    Activity, Zap, CheckCircle, XCircle, PhoneCall
} from 'lucide-react';
import './SafetySection.css';

const alertsData = [
    { id: 1, type: 'warning', zone: 'Zone A - North Gate', msg: 'Crowd density high (87%)', time: '2s ago', active: true },
    { id: 2, type: 'safe', zone: 'Zone B - Main Stage', msg: 'All clear — normal levels', time: '15s ago', active: false },
    { id: 3, type: 'danger', zone: 'Zone C - Fireworks Area', msg: 'Unsafe launch angle detected!', time: '45s ago', active: true },
    { id: 4, type: 'safe', zone: 'Zone D - Exit Points', msg: 'Evacuation routes clear', time: '1m ago', active: false },
];

const metrics = [
    { label: 'Crowd Density', value: 73, unit: '%', color: '#f5a623', icon: <Users size={16} /> },
    { label: 'Air Quality (AQI)', value: 42, unit: '', color: '#00d4aa', icon: <Activity size={16} /> },
    { label: 'Noise Level', value: 88, unit: 'dB', color: '#ff6b35', icon: <Radio size={16} /> },
    { label: 'Emergency Units', value: 6, unit: '/8', color: '#8b5cf6', icon: <PhoneCall size={16} /> },
];

const zones = [
    { id: 'A', x: 20, y: 20, label: 'North Gate', status: 'warning', density: 87 },
    { id: 'B', x: 55, y: 35, label: 'Main Stage', status: 'safe', density: 54 },
    { id: 'C', x: 75, y: 65, label: 'Fireworks', status: 'danger', density: 62 },
    { id: 'D', x: 30, y: 70, label: 'Exit Points', status: 'safe', density: 31 },
    { id: 'E', x: 50, y: 55, label: 'Food Court', status: 'safe', density: 45 },
];

export default function SafetySection() {
    const [activeZone, setActiveZone] = useState(null);
    const [ticker, setTicker] = useState(0);
    const [animateMetrics, setAnimateMetrics] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setAnimateMetrics(true); },
            { threshold: 0.3 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const interval = setInterval(() => setTicker(t => t + 1), 3000);
        return () => clearInterval(interval);
    }, []);

    const statusColor = { safe: '#00d4aa', warning: '#f5a623', danger: '#ff4757' };
    const statusIcon = { safe: <CheckCircle size={14} />, warning: <AlertTriangle size={14} />, danger: <XCircle size={14} /> };

    return (
        <section id="safety" className="safety-section" ref={sectionRef}>
            <div className="section-inner">
                {/* Header */}
                <div className="section-header">
                    <div className="section-tag tag-orange">
                        <Shield size={12} /> Safety System
                    </div>
                    <h2 className="section-title">
                        Smart Festival <span className="gradient-text-gold">Safety Monitor</span>
                    </h2>
                    <p className="section-desc">
                        Real-time AI-powered monitoring of crowd density, fireworks safety zones,
                        and instant emergency alerts to protect every attendee.
                    </p>
                </div>

                <div className="safety-grid">
                    {/* Live Crowd Map */}
                    <div className="safety-map-card card">
                        <div className="card-header">
                            <div className="card-title">
                                <MapPin size={16} style={{ color: '#f5a623' }} />
                                Live Festival Map
                            </div>
                            <div className="live-indicator">
                                <span className="live-dot" />
                                LIVE
                            </div>
                        </div>

                        <div className="festival-map">
                            <div className="map-bg" />
                            {zones.map((zone) => (
                                <button
                                    key={zone.id}
                                    className={`zone-dot ${zone.status} ${activeZone === zone.id ? 'active' : ''}`}
                                    style={{ left: zone.x + '%', top: zone.y + '%', '--zone-color': statusColor[zone.status] }}
                                    onClick={() => setActiveZone(activeZone === zone.id ? null : zone.id)}
                                >
                                    <span className="zone-ring" />
                                    <span className="zone-label">{zone.id}</span>
                                    {activeZone === zone.id && (
                                        <div className="zone-tooltip">
                                            <div className="tooltip-zone">{zone.label}</div>
                                            <div className="tooltip-density">Density: {zone.density}%</div>
                                            <div className={`tooltip-status ${zone.status}`}>
                                                {statusIcon[zone.status]} {zone.status.toUpperCase()}
                                            </div>
                                        </div>
                                    )}
                                </button>
                            ))}
                        </div>

                        <div className="map-legend">
                            {Object.entries(statusColor).map(([key, color]) => (
                                <div key={key} className="legend-item">
                                    <span className="legend-dot" style={{ background: color }} />
                                    {key.charAt(0).toUpperCase() + key.slice(1)}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Metrics */}
                    <div className="safety-right">
                        <div className="metrics-grid">
                            {metrics.map((m, i) => (
                                <div className="metric-card card" key={i}>
                                    <div className="metric-header">
                                        <span style={{ color: m.color }}>{m.icon}</span>
                                        <span className="metric-label">{m.label}</span>
                                    </div>
                                    <div className="metric-value" style={{ color: m.color }}>
                                        {m.value}<span className="metric-unit">{m.unit}</span>
                                    </div>
                                    <div className="metric-bar">
                                        <div
                                            className="metric-bar-fill"
                                            style={{
                                                '--target-width': Math.min(m.value, 100) + '%',
                                                background: m.color,
                                                width: animateMetrics ? Math.min(m.value, 100) + '%' : '0%',
                                            }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Alert Feed */}
                        <div className="alerts-card card">
                            <div className="card-header">
                                <div className="card-title">
                                    <Bell size={16} style={{ color: '#ff6b35' }} />
                                    Alert Feed
                                </div>
                                <span className="alerts-count">
                                    {alertsData.filter(a => a.active).length} Active
                                </span>
                            </div>

                            <div className="alerts-list">
                                {alertsData.map((alert) => (
                                    <div
                                        key={alert.id}
                                        className={`alert-item alert-${alert.type} ${alert.active ? 'active' : ''}`}
                                    >
                                        <div className="alert-icon">
                                            {statusIcon[alert.type]}
                                        </div>
                                        <div className="alert-body">
                                            <div className="alert-zone">{alert.zone}</div>
                                            <div className="alert-msg">{alert.msg}</div>
                                        </div>
                                        <div className="alert-time">{alert.time}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Features row */}
                <div className="safety-features">
                    {[
                        { icon: <Zap size={20} />, title: 'Instant Alerts', desc: 'Sub-second alert delivery to emergency services and attendees' },
                        { icon: <Users size={20} />, title: 'Crowd AI', desc: 'Computer vision analysis of crowd density and movement patterns' },
                        { icon: <Shield size={20} />, title: 'Fireworks Safety', desc: 'Sensor-based detection of unsafe launch angles and misfire risks' },
                        { icon: <PhoneCall size={20} />, title: 'Emergency Dispatch', desc: 'One-tap connection to police, fire brigade, and medical teams' },
                    ].map((f, i) => (
                        <div key={i} className="safety-feature card">
                            <div className="sf-icon">{f.icon}</div>
                            <div className="sf-title">{f.title}</div>
                            <div className="sf-desc">{f.desc}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
