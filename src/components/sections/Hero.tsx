'use client';

import { useEffect, useState } from 'react';

export default function Hero() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <section
            id="hero"
            style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
                padding: '120px 24px 80px',
            }}
        >
            {/* Animated Background Effects */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'radial-gradient(ellipse at 50% 0%, rgba(139, 92, 246, 0.15) 0%, transparent 50%)',
                    pointerEvents: 'none',
                }}
            />

            {/* Floating orbs */}
            <div
                style={{
                    position: 'absolute',
                    top: '15%',
                    left: '5%',
                    width: '400px',
                    height: '400px',
                    background: 'radial-gradient(circle, rgba(0, 240, 255, 0.12) 0%, transparent 70%)',
                    filter: 'blur(80px)',
                    animation: 'float 8s ease-in-out infinite',
                    pointerEvents: 'none',
                }}
            />
            <div
                style={{
                    position: 'absolute',
                    bottom: '15%',
                    right: '5%',
                    width: '500px',
                    height: '500px',
                    background: 'radial-gradient(circle, rgba(236, 72, 153, 0.12) 0%, transparent 70%)',
                    filter: 'blur(100px)',
                    animation: 'float 10s ease-in-out infinite reverse',
                    pointerEvents: 'none',
                }}
            />
            <div
                style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '600px',
                    height: '600px',
                    background: 'radial-gradient(circle, rgba(139, 92, 246, 0.08) 0%, transparent 70%)',
                    filter: 'blur(120px)',
                    pointerEvents: 'none',
                }}
            />

            {/* Grid Pattern */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.015) 1px, transparent 1px)
          `,
                    backgroundSize: '80px 80px',
                    pointerEvents: 'none',
                }}
            />

            {/* Radial gradient overlay */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'radial-gradient(circle at 50% 50%, transparent 0%, var(--bg-primary) 70%)',
                    pointerEvents: 'none',
                }}
            />

            {/* Content */}
            <div
                style={{
                    maxWidth: '1000px',
                    textAlign: 'center',
                    position: 'relative',
                    zIndex: 1,
                    opacity: mounted ? 1 : 0,
                    transform: mounted ? 'translateY(0)' : 'translateY(40px)',
                    transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
            >
                {/* Status Badge */}
                <div
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '10px 20px',
                        background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.15) 0%, rgba(0, 240, 255, 0.1) 100%)',
                        border: '1px solid rgba(139, 92, 246, 0.3)',
                        borderRadius: '100px',
                        marginBottom: '40px',
                        fontSize: '14px',
                        fontWeight: 500,
                        color: 'var(--text-primary)',
                        backdropFilter: 'blur(10px)',
                    }}
                >
                    <span
                        style={{
                            width: '8px',
                            height: '8px',
                            background: '#10b981',
                            borderRadius: '50%',
                            boxShadow: '0 0 10px #10b981',
                            animation: 'pulse-glow 2s ease-in-out infinite',
                        }}
                    />
                    <span style={{ color: 'var(--text-secondary)' }}>Open to</span>
                    <span style={{ color: 'var(--accent-cyan)' }}>New Opportunities</span>
                </div>

                {/* Main Headline */}
                <h1
                    style={{
                        fontSize: 'clamp(44px, 9vw, 80px)',
                        fontWeight: 800,
                        lineHeight: 1.05,
                        letterSpacing: '-0.04em',
                        marginBottom: '28px',
                    }}
                >
                    Crafting{' '}
                    <span
                        className="gradient-text"
                        style={{
                            backgroundImage: 'linear-gradient(135deg, #00f0ff 0%, #8b5cf6 50%, #ec4899 100%)',
                        }}
                    >
                        Secure
                    </span>
                    <br />
                    & Scalable{' '}
                    <span
                        className="gradient-text"
                        style={{
                            backgroundImage: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 50%, #f97316 100%)',
                        }}
                    >
                        Software
                    </span>
                </h1>

                {/* Identity */}
                <div
                    style={{
                        fontSize: 'clamp(20px, 3.5vw, 26px)',
                        fontWeight: 600,
                        marginBottom: '20px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '12px',
                        flexWrap: 'wrap',
                    }}
                >
                    <span style={{ color: 'var(--text-primary)' }}>Jexen</span>
                    <span style={{ color: 'var(--border-subtle)' }}>—</span>
                    <span style={{ color: 'var(--accent-cyan)' }}>Software Developer</span>
                    <span style={{ color: 'var(--border-subtle)' }}>•</span>
                    <span style={{ color: 'var(--accent-purple)' }}>Security Enthusiast</span>
                </div>

                {/* Subtitle */}
                <p
                    style={{
                        fontSize: '18px',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.7,
                        marginBottom: '48px',
                        maxWidth: '600px',
                        marginLeft: 'auto',
                        marginRight: 'auto',
                    }}
                >
                    Transforming complex challenges into elegant solutions.
                    Building robust systems with a security-first mindset.
                </p>

                {/* CTAs */}
                <div
                    style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '16px',
                        justifyContent: 'center',
                        marginBottom: '60px',
                    }}
                >
                    <a
                        href="#projects"
                        className="btn-primary"
                        style={{
                            padding: '16px 36px',
                            fontSize: '15px',
                            fontWeight: 600,
                        }}
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M3 3h18v18H3zM9 9h6v6H9z" />
                        </svg>
                        View Projects
                    </a>
                    <a
                        href="#contact"
                        className="btn-secondary"
                        style={{
                            padding: '16px 36px',
                            fontSize: '15px',
                            fontWeight: 600,
                        }}
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                        </svg>
                        Contact Me
                    </a>
                </div>

                {/* Tech stack preview */}
                <div
                    style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '12px',
                        justifyContent: 'center',
                        marginBottom: '60px',
                    }}
                >
                    {['React', 'Next.js', 'TypeScript', 'Python', 'Security', 'Cloud'].map((tech, i) => (
                        <span
                            key={tech}
                            style={{
                                padding: '8px 16px',
                                background: 'rgba(255, 255, 255, 0.03)',
                                border: '1px solid var(--border-subtle)',
                                borderRadius: '8px',
                                fontSize: '13px',
                                color: 'var(--text-muted)',
                                opacity: mounted ? 1 : 0,
                                transform: mounted ? 'translateY(0)' : 'translateY(10px)',
                                transition: `all 0.5s ease-out ${0.8 + i * 0.08}s`,
                            }}
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                {/* Scroll Indicator */}
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '8px',
                        color: 'var(--text-muted)',
                        fontSize: '13px',
                        animation: 'float 3s ease-in-out infinite',
                    }}
                >
                    <span>Scroll to explore</span>
                    <div
                        style={{
                            width: '24px',
                            height: '40px',
                            border: '2px solid var(--border-subtle)',
                            borderRadius: '12px',
                            display: 'flex',
                            justifyContent: 'center',
                            paddingTop: '8px',
                        }}
                    >
                        <div
                            style={{
                                width: '4px',
                                height: '8px',
                                background: 'var(--accent-cyan)',
                                borderRadius: '2px',
                                animation: 'float 1.5s ease-in-out infinite',
                            }}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
