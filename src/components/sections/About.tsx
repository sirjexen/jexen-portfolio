'use client';

import { useEffect, useRef, useState } from 'react';

const stats = [
    { value: '3+', label: 'Years Experience', icon: '📅' },
    { value: '50+', label: 'Projects Delivered', icon: '🚀' },
    { value: '100%', label: 'Client Satisfaction', icon: '⭐' },
    { value: '24/7', label: 'Dedicated Support', icon: '💬' },
];

const highlights = [
    {
        title: 'Full-Stack Development',
        description: 'End-to-end solutions from frontend to backend, databases to deployment.',
        icon: '⚡',
        color: '#00f0ff',
    },
    {
        title: 'Security-First Mindset',
        description: 'Building systems with security baked in, not bolted on afterwards.',
        icon: '🛡️',
        color: '#ef4444',
    },
    {
        title: 'Product Thinking',
        description: 'Not just writing code — solving real problems with measurable impact.',
        icon: '💡',
        color: '#8b5cf6',
    },
];

export default function About() {
    const sectionRef = useRef<HTMLElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.15 }
        );
        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }
        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="about"
            className="section"
            style={{
                background: 'var(--bg-secondary)',
            }}
        >
            {/* Section Header */}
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
                    About Me
                </span>
                <h2 className="section-title" style={{ marginBottom: '16px' }}>
                    Visionary <span className="gradient-text">Builder</span> & Problem Solver
                </h2>
                <p className="section-subtitle" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
                    Passionate about creating technology that makes a difference.
                </p>
            </div>

            {/* Main Content Grid */}
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                    gap: '40px',
                    marginBottom: '60px',
                }}
            >
                {/* Left - About Text */}
                <div
                    style={{
                        opacity: isVisible ? 1 : 0,
                        transform: isVisible ? 'translateX(0)' : 'translateX(-30px)',
                        transition: 'all 0.8s ease-out',
                    }}
                >
                    <div
                        style={{
                            color: 'var(--text-secondary)',
                            fontSize: '17px',
                            lineHeight: 1.9,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '20px',
                        }}
                    >
                        <p>
                            I&apos;m <strong style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Jexen</strong>, a software developer
                            driven by the pursuit of building impactful technology. I don&apos;t just write code —
                            I architect <span style={{ color: 'var(--accent-cyan)' }}>secure</span>, <span style={{ color: 'var(--accent-purple)' }}>scalable</span> solutions
                            that solve real problems.
                        </p>
                        <p>
                            With expertise spanning <strong style={{ color: 'var(--text-primary)' }}>full-stack development</strong> and
                            <strong style={{ color: 'var(--text-primary)' }}> cybersecurity</strong>, I bring a unique perspective
                            to every project. From building robust web applications to conducting security assessments,
                            I ensure every system I touch is both powerful and protected.
                        </p>
                        <p>
                            My mission: to create software that&apos;s not just functional, but
                            <span style={{ color: 'var(--accent-pink)', fontWeight: 600 }}> exceptional</span> —
                            built to last, secure by design, and ready for scale.
                        </p>
                    </div>

                    {/* Personality Traits */}
                    <div
                        style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '10px',
                            marginTop: '32px',
                        }}
                    >
                        {['Visionary', 'Builder', 'Problem-Solver', 'Innovator', 'Security-Focused'].map((trait) => (
                            <span
                                key={trait}
                                style={{
                                    padding: '8px 16px',
                                    background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.15) 0%, rgba(0, 240, 255, 0.1) 100%)',
                                    border: '1px solid rgba(139, 92, 246, 0.3)',
                                    borderRadius: '8px',
                                    fontSize: '13px',
                                    fontWeight: 500,
                                    color: 'var(--text-primary)',
                                }}
                            >
                                {trait}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Right - Highlights */}
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '16px',
                        opacity: isVisible ? 1 : 0,
                        transform: isVisible ? 'translateX(0)' : 'translateX(30px)',
                        transition: 'all 0.8s ease-out 0.2s',
                    }}
                >
                    {highlights.map((item, i) => (
                        <div
                            key={item.title}
                            className="card"
                            style={{
                                display: 'flex',
                                gap: '16px',
                                alignItems: 'flex-start',
                                opacity: isVisible ? 1 : 0,
                                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                                transition: `all 0.5s ease-out ${0.3 + i * 0.1}s`,
                            }}
                        >
                            <div
                                style={{
                                    width: '48px',
                                    height: '48px',
                                    borderRadius: '12px',
                                    background: `${item.color}15`,
                                    border: `1px solid ${item.color}30`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '22px',
                                    flexShrink: 0,
                                }}
                            >
                                {item.icon}
                            </div>
                            <div>
                                <h4
                                    style={{
                                        fontSize: '16px',
                                        fontWeight: 600,
                                        color: 'var(--text-primary)',
                                        marginBottom: '6px',
                                    }}
                                >
                                    {item.title}
                                </h4>
                                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Stats Grid */}
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '20px',
                }}
            >
                {stats.map((stat, i) => (
                    <div
                        key={stat.label}
                        className="gradient-border"
                        style={{
                            padding: '28px',
                            textAlign: 'center',
                            opacity: isVisible ? 1 : 0,
                            transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                            transition: `all 0.5s ease-out ${0.4 + i * 0.1}s`,
                        }}
                    >
                        <div style={{ fontSize: '28px', marginBottom: '8px' }}>{stat.icon}</div>
                        <div
                            className="gradient-text"
                            style={{
                                fontSize: '36px',
                                fontWeight: 700,
                                marginBottom: '6px',
                                letterSpacing: '-0.02em',
                            }}
                        >
                            {stat.value}
                        </div>
                        <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>{stat.label}</div>
                    </div>
                ))}
            </div>
        </section>
    );
}
