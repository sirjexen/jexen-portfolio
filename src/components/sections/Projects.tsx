'use client';

import { useEffect, useRef, useState } from 'react';

const projects = [
    {
        title: 'QuantumSync',
        category: 'Enterprise Platform',
        problem: 'Businesses struggled with real-time data synchronization across distributed systems, leading to inconsistencies and delays.',
        solution: 'Built a high-performance sync engine using event-driven architecture, enabling sub-second data propagation across global nodes.',
        stack: ['TypeScript', 'Node.js', 'Redis', 'PostgreSQL', 'Docker', 'WebSocket'],
        impact: '99.9% sync reliability, 50ms average latency',
        color: '#00f0ff',
        icon: '⚡',
    },
    {
        title: 'SecureShield',
        category: 'Security Tool',
        problem: 'Organizations lacked visibility into their security posture, missing critical vulnerabilities until it was too late.',
        solution: 'Developed an automated security scanner that performs continuous vulnerability assessments, penetration testing, and threat detection.',
        stack: ['Python', 'Go', 'Nmap', 'Burp Suite', 'PostgreSQL', 'Docker'],
        impact: '500+ vulnerabilities detected, Zero breaches since deployment',
        color: '#ef4444',
        icon: '🛡️',
    },
    {
        title: 'NeuraDash',
        category: 'Analytics Platform',
        problem: 'Data teams wasted hours manually creating dashboards and reports from complex datasets.',
        solution: 'Developed an AI-powered analytics platform that auto-generates insights and interactive visualizations from raw data.',
        stack: ['React', 'Python', 'FastAPI', 'TensorFlow', 'D3.js', 'Redis'],
        impact: '70% reduction in report creation time',
        color: '#8b5cf6',
        icon: '📊',
    },
    {
        title: 'CipherVault',
        category: 'Encryption System',
        problem: 'Teams needed a secure, user-friendly way to manage credentials and sensitive data across environments.',
        solution: 'Created an end-to-end encrypted vault with zero-knowledge architecture, supporting team collaboration and audit trails.',
        stack: ['Go', 'React', 'AES-256', 'MongoDB', 'WebAuthn', 'HSM'],
        impact: '100% encryption, SOC2 & ISO27001 compliant',
        color: '#ec4899',
        icon: '🔐',
    },
];

export default function Projects() {
    const sectionRef = useRef<HTMLElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );
        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }
        return () => observer.disconnect();
    }, []);

    return (
        <section ref={sectionRef} id="projects" className="section">
            <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                <span
                    style={{
                        fontSize: '14px',
                        fontWeight: 600,
                        color: 'var(--accent-cyan)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.15em',
                        marginBottom: '16px',
                        display: 'block',
                    }}
                >
                    Featured Work
                </span>
                <h2 className="section-title" style={{ marginBottom: '16px' }}>
                    Projects That <span className="gradient-text">Make an Impact</span>
                </h2>
                <p className="section-subtitle" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
                    Real software solutions built with precision, purpose, and a relentless focus on security and scalability.
                </p>
            </div>

            <div
                style={{
                    display: 'grid',
                    gap: '28px',
                }}
            >
                {projects.map((project, index) => (
                    <div
                        key={project.title}
                        className="card"
                        style={{
                            opacity: isVisible ? 1 : 0,
                            transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
                            transition: `all 0.6s ease-out ${index * 0.12}s`,
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                            gap: '32px',
                            padding: '36px',
                            position: 'relative',
                            overflow: 'hidden',
                        }}
                    >
                        {/* Glow effect */}
                        <div
                            style={{
                                position: 'absolute',
                                top: 0,
                                right: 0,
                                width: '300px',
                                height: '300px',
                                background: `radial-gradient(circle, ${project.color}08 0%, transparent 70%)`,
                                pointerEvents: 'none',
                            }}
                        />

                        {/* Left - Info */}
                        <div style={{ position: 'relative' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                                <div
                                    style={{
                                        width: '48px',
                                        height: '48px',
                                        borderRadius: '12px',
                                        background: `${project.color}15`,
                                        border: `1px solid ${project.color}40`,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '22px',
                                    }}
                                >
                                    {project.icon}
                                </div>
                                <div>
                                    <h3
                                        style={{
                                            fontSize: '24px',
                                            fontWeight: 700,
                                            letterSpacing: '-0.02em',
                                            color: 'var(--text-primary)',
                                        }}
                                    >
                                        {project.title}
                                    </h3>
                                    <span
                                        style={{
                                            fontSize: '12px',
                                            fontWeight: 600,
                                            color: project.color,
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.05em',
                                        }}
                                    >
                                        {project.category}
                                    </span>
                                </div>
                            </div>

                            <div style={{ marginBottom: '20px' }}>
                                <div
                                    style={{
                                        fontSize: '11px',
                                        color: 'var(--text-muted)',
                                        marginBottom: '8px',
                                        fontWeight: 600,
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.1em',
                                    }}
                                >
                                    The Problem
                                </div>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: 1.7 }}>
                                    {project.problem}
                                </p>
                            </div>
                            <div>
                                <div
                                    style={{
                                        fontSize: '11px',
                                        color: 'var(--text-muted)',
                                        marginBottom: '8px',
                                        fontWeight: 600,
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.1em',
                                    }}
                                >
                                    The Solution
                                </div>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: 1.7 }}>
                                    {project.solution}
                                </p>
                            </div>
                        </div>

                        {/* Right - Tech & Impact */}
                        <div
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                position: 'relative',
                            }}
                        >
                            <div>
                                <div
                                    style={{
                                        fontSize: '11px',
                                        color: 'var(--text-muted)',
                                        marginBottom: '12px',
                                        fontWeight: 600,
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.1em',
                                    }}
                                >
                                    Tech Stack
                                </div>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                    {project.stack.map((tech) => (
                                        <span
                                            key={tech}
                                            className="tech-badge"
                                            style={{
                                                background: 'var(--bg-primary)',
                                                fontSize: '12px',
                                                fontWeight: 500,
                                            }}
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div
                                style={{
                                    marginTop: '24px',
                                    padding: '24px',
                                    background: `linear-gradient(135deg, ${project.color}10 0%, transparent 100%)`,
                                    borderRadius: '14px',
                                    border: `1px solid ${project.color}25`,
                                }}
                            >
                                <div
                                    style={{
                                        fontSize: '11px',
                                        color: 'var(--text-muted)',
                                        marginBottom: '8px',
                                        fontWeight: 600,
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.1em',
                                    }}
                                >
                                    Impact
                                </div>
                                <div
                                    style={{
                                        fontSize: '18px',
                                        fontWeight: 700,
                                        color: project.color,
                                        letterSpacing: '-0.01em',
                                    }}
                                >
                                    {project.impact}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* View More CTA */}
            <div style={{ textAlign: 'center', marginTop: '48px' }}>
                <a
                    href="#contact"
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '12px 24px',
                        background: 'transparent',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: '10px',
                        color: 'var(--text-secondary)',
                        fontSize: '14px',
                        fontWeight: 500,
                        textDecoration: 'none',
                        transition: 'all 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = 'var(--accent-cyan)';
                        e.currentTarget.style.color = 'var(--accent-cyan)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'var(--border-subtle)';
                        e.currentTarget.style.color = 'var(--text-secondary)';
                    }}
                >
                    Interested in working together?
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </a>
            </div>
        </section>
    );
}
