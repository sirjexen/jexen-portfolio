'use client';

import { useEffect, useRef, useState } from 'react';

const skillCategories = [
    {
        name: 'Frontend',
        color: '#00f0ff',
        skills: [
            { name: 'React', icon: '⚛️' },
            { name: 'Next.js', icon: '▲' },
            { name: 'TypeScript', icon: '📘' },
            { name: 'Tailwind CSS', icon: '🎨' },
            { name: 'Vue.js', icon: '💚' },
            { name: 'HTML5/CSS3', icon: '🌐' },
        ],
    },
    {
        name: 'Backend',
        color: '#8b5cf6',
        skills: [
            { name: 'Node.js', icon: '💚' },
            { name: 'Python', icon: '🐍' },
            { name: 'Go', icon: '🔵' },
            { name: 'PostgreSQL', icon: '🐘' },
            { name: 'MongoDB', icon: '🍃' },
            { name: 'Redis', icon: '🔴' },
        ],
    },
    {
        name: 'Cybersecurity',
        color: '#ef4444',
        skills: [
            { name: 'Penetration Testing', icon: '🔓' },
            { name: 'Network Security', icon: '🛡️' },
            { name: 'Cryptography', icon: '🔐' },
            { name: 'OWASP Top 10', icon: '⚠️' },
            { name: 'Burp Suite', icon: '🕷️' },
            { name: 'Wireshark', icon: '🦈' },
        ],
    },
    {
        name: 'Security Tools',
        color: '#f97316',
        skills: [
            { name: 'Metasploit', icon: '💀' },
            { name: 'Nmap', icon: '🗺️' },
            { name: 'Kali Linux', icon: '🐉' },
            { name: 'Hashcat', icon: '🔑' },
            { name: 'SQLMap', icon: '💉' },
            { name: 'Maltego', icon: '🔍' },
        ],
    },
    {
        name: 'DevOps & Cloud',
        color: '#ec4899',
        skills: [
            { name: 'Docker', icon: '🐳' },
            { name: 'AWS', icon: '☁️' },
            { name: 'CI/CD', icon: '🔄' },
            { name: 'Kubernetes', icon: '☸️' },
            { name: 'Linux', icon: '🐧' },
            { name: 'Terraform', icon: '🏗️' },
        ],
    },
    {
        name: 'Tools & Practices',
        color: '#10b981',
        skills: [
            { name: 'Git', icon: '📦' },
            { name: 'REST APIs', icon: '🔗' },
            { name: 'GraphQL', icon: '◼️' },
            { name: 'Testing', icon: '🧪' },
            { name: 'Agile/Scrum', icon: '🏃' },
            { name: 'System Design', icon: '📐' },
        ],
    },
];

export default function Skills() {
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
        <section
            ref={sectionRef}
            id="skills"
            className="section"
            style={{ background: 'var(--bg-secondary)' }}
        >
            <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                <span
                    style={{
                        fontSize: '14px',
                        fontWeight: 600,
                        color: 'var(--accent-purple)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        marginBottom: '16px',
                        display: 'block',
                    }}
                >
                    Technical Arsenal
                </span>
                <h2 className="section-title" style={{ marginBottom: '16px' }}>
                    My <span className="gradient-text">Tech Stack</span>
                </h2>
                <p className="section-subtitle" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
                    A comprehensive toolkit spanning development, security, and infrastructure — built for creating robust, secure, and scalable systems.
                </p>
            </div>

            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                    gap: '24px',
                }}
            >
                {skillCategories.map((category, catIndex) => (
                    <div
                        key={category.name}
                        className="card"
                        style={{
                            opacity: isVisible ? 1 : 0,
                            transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                            transition: `all 0.5s ease-out ${catIndex * 0.1}s`,
                            position: 'relative',
                            overflow: 'hidden',
                        }}
                    >
                        {/* Glow effect */}
                        <div
                            style={{
                                position: 'absolute',
                                top: '-50%',
                                right: '-50%',
                                width: '100%',
                                height: '100%',
                                background: `radial-gradient(circle, ${category.color}10 0%, transparent 70%)`,
                                pointerEvents: 'none',
                            }}
                        />

                        <div
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                marginBottom: '20px',
                                position: 'relative',
                            }}
                        >
                            <div
                                style={{
                                    width: '12px',
                                    height: '12px',
                                    borderRadius: '50%',
                                    background: category.color,
                                    boxShadow: `0 0 15px ${category.color}, 0 0 30px ${category.color}50`,
                                }}
                            />
                            <h3
                                style={{
                                    fontSize: '18px',
                                    fontWeight: 700,
                                    color: 'var(--text-primary)',
                                    letterSpacing: '-0.01em',
                                }}
                            >
                                {category.name}
                            </h3>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', position: 'relative' }}>
                            {category.skills.map((skill, skillIndex) => (
                                <div
                                    key={skill.name}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '10px',
                                        padding: '10px 14px',
                                        background: 'var(--bg-secondary)',
                                        borderRadius: '10px',
                                        border: '1px solid var(--border-subtle)',
                                        transition: 'all 0.2s ease',
                                        cursor: 'default',
                                        opacity: isVisible ? 1 : 0,
                                        transform: isVisible ? 'translateX(0)' : 'translateX(-10px)',
                                        transitionDelay: `${catIndex * 0.1 + skillIndex * 0.03}s`,
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.borderColor = category.color;
                                        e.currentTarget.style.background = `${category.color}10`;
                                        e.currentTarget.style.transform = 'scale(1.02)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.borderColor = 'var(--border-subtle)';
                                        e.currentTarget.style.background = 'var(--bg-secondary)';
                                        e.currentTarget.style.transform = 'scale(1)';
                                    }}
                                >
                                    <span style={{ fontSize: '18px' }}>{skill.icon}</span>
                                    <span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: 500 }}>
                                        {skill.name}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Bottom stats */}
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '24px',
                    marginTop: '60px',
                    padding: '32px',
                    background: 'var(--bg-card)',
                    borderRadius: '16px',
                    border: '1px solid var(--border-subtle)',
                }}
            >
                {[
                    { value: '6+', label: 'Categories', color: '#00f0ff' },
                    { value: '36+', label: 'Technologies', color: '#8b5cf6' },
                    { value: '∞', label: 'Learning Mindset', color: '#ec4899' },
                ].map((stat, i) => (
                    <div
                        key={i}
                        style={{
                            textAlign: 'center',
                            opacity: isVisible ? 1 : 0,
                            transition: `all 0.6s ease-out ${0.5 + i * 0.1}s`,
                        }}
                    >
                        <div
                            style={{
                                fontSize: '36px',
                                fontWeight: 700,
                                color: stat.color,
                                marginBottom: '4px',
                                textShadow: `0 0 30px ${stat.color}50`,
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
