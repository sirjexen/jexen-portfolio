'use client';

export default function Footer() {
    return (
        <footer
            style={{
                padding: '40px 24px',
                borderTop: '1px solid var(--border-subtle)',
                background: 'var(--bg-secondary)',
            }}
        >
            <div
                style={{
                    maxWidth: '1200px',
                    margin: '0 auto',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '24px',
                    textAlign: 'center',
                }}
            >
                {/* Brand */}
                <a
                    href="#"
                    style={{
                        fontSize: '28px',
                        fontWeight: 700,
                        textDecoration: 'none',
                        letterSpacing: '-0.02em',
                    }}
                    className="gradient-text"
                >
                    Jexen
                </a>

                {/* Tagline */}
                <p
                    style={{
                        fontSize: '15px',
                        color: 'var(--text-secondary)',
                        maxWidth: '400px',
                    }}
                >
                    Building the future, one line of code at a time.
                </p>

                {/* Social Links */}
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                    <a
                        href="https://t.me/jeexeen"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '44px',
                            height: '44px',
                            borderRadius: '12px',
                            background: 'var(--bg-card)',
                            border: '1px solid var(--border-subtle)',
                            color: 'var(--text-secondary)',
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
                        aria-label="Telegram"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                        </svg>
                    </a>
                </div>

                {/* Copyright */}
                <p
                    style={{
                        fontSize: '13px',
                        color: 'var(--text-muted)',
                        marginTop: '16px',
                    }}
                >
                    © {new Date().getFullYear()} Jexen. Crafted with precision & passion.
                </p>
            </div>
        </footer>
    );
}
