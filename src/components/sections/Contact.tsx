'use client';

import { useEffect, useRef, useState } from 'react';

export default function Contact() {
    const sectionRef = useRef<HTMLElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.2 }
        );
        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }
        return () => observer.disconnect();
    }, []);

    return (
        <section ref={sectionRef} id="contact" className="section">
            <div
                style={{
                    maxWidth: '800px',
                    margin: '0 auto',
                    textAlign: 'center',
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                    transition: 'all 0.8s ease-out',
                }}
            >
                <span
                    style={{
                        fontSize: '14px',
                        fontWeight: 600,
                        color: 'var(--accent-pink)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.15em',
                        marginBottom: '16px',
                        display: 'block',
                    }}
                >
                    Get In Touch
                </span>
                <h2 className="section-title" style={{ marginBottom: '24px' }}>
                    Let&apos;s Build Something <span className="gradient-text">Extraordinary</span>
                </h2>
                <p
                    style={{
                        fontSize: '18px',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.7,
                        marginBottom: '48px',
                    }}
                >
                    Have a project in mind? Looking for a developer who brings both
                    <span style={{ color: 'var(--text-primary)' }}> technical depth</span> and
                    <span style={{ color: 'var(--text-primary)' }}> security expertise</span>?
                    I&apos;m ready to turn your ideas into reality.
                </p>

                {/* Services */}
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: '16px',
                        marginBottom: '48px',
                    }}
                >
                    {[
                        { title: 'Web Development', icon: '🌐', color: '#00f0ff' },
                        { title: 'Security Audits', icon: '🛡️', color: '#ef4444' },
                        { title: 'System Design', icon: '📐', color: '#8b5cf6' },
                        { title: 'Consulting', icon: '💼', color: '#10b981' },
                    ].map((service, i) => (
                        <div
                            key={service.title}
                            style={{
                                padding: '20px',
                                background: 'var(--bg-card)',
                                border: '1px solid var(--border-subtle)',
                                borderRadius: '12px',
                                opacity: isVisible ? 1 : 0,
                                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                                transition: `all 0.5s ease-out ${0.2 + i * 0.1}s`,
                            }}
                        >
                            <div style={{ fontSize: '28px', marginBottom: '10px' }}>{service.icon}</div>
                            <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>
                                {service.title}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Contact Card */}
                <div
                    className="gradient-border"
                    style={{
                        padding: '48px',
                        marginBottom: '40px',
                    }}
                >
                    <div
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '28px',
                        }}
                    >
                        {/* Telegram */}
                        <div style={{ textAlign: 'center' }}>
                            <div
                                style={{
                                    fontSize: '13px',
                                    color: 'var(--text-muted)',
                                    marginBottom: '12px',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.1em',
                                    fontWeight: 600,
                                }}
                            >
                                Reach me on Telegram
                            </div>
                            <a
                                href="https://t.me/jeexeen"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    fontSize: '28px',
                                    fontWeight: 700,
                                    color: 'var(--accent-cyan)',
                                    textDecoration: 'none',
                                    transition: 'all 0.3s ease',
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.textShadow = '0 0 30px var(--accent-cyan)';
                                    e.currentTarget.style.transform = 'scale(1.02)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.textShadow = 'none';
                                    e.currentTarget.style.transform = 'scale(1)';
                                }}
                            >
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                                </svg>
                                @jeexeen
                            </a>
                        </div>

                        {/* Divider */}
                        <div
                            style={{
                                width: '80%',
                                height: '1px',
                                background: 'linear-gradient(90deg, transparent, var(--border-subtle), transparent)',
                            }}
                        />

                        {/* Response Time */}
                        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', justifyContent: 'center' }}>
                            <div
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '10px',
                                    padding: '12px 20px',
                                    background: 'rgba(16, 185, 129, 0.1)',
                                    borderRadius: '100px',
                                    fontSize: '14px',
                                    color: '#10b981',
                                    border: '1px solid rgba(16, 185, 129, 0.2)',
                                }}
                            >
                                <span
                                    style={{
                                        width: '10px',
                                        height: '10px',
                                        background: '#10b981',
                                        borderRadius: '50%',
                                        boxShadow: '0 0 10px #10b981',
                                        animation: 'pulse-glow 2s ease-in-out infinite',
                                    }}
                                />
                                Available Now
                            </div>
                            <div
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    padding: '12px 20px',
                                    background: 'rgba(0, 240, 255, 0.1)',
                                    borderRadius: '100px',
                                    fontSize: '14px',
                                    color: 'var(--accent-cyan)',
                                    border: '1px solid rgba(0, 240, 255, 0.2)',
                                }}
                            >
                                ⚡ Fast Response
                            </div>
                        </div>
                    </div>
                </div>

                {/* CTA Button */}
                <a
                    href="https://t.me/jeexeen"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                    style={{
                        fontSize: '16px',
                        padding: '18px 48px',
                        fontWeight: 600,
                    }}
                >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                    </svg>
                    Start a Conversation
                </a>
            </div>
        </section>
    );
}
