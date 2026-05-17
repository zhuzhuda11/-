import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const floatingNavItems = [
  { zh: '核心技术', id: 'technology', key: 'tech' },
  { zh: '管线', id: 'pipeline', key: 'pipeline' },
];

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const handleNavClick = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/#' + id);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: 'rgba(251, 253, 252, 0.8)',
      backdropFilter: 'blur(20px) saturate(180%)',
      WebkitBackdropFilter: 'blur(20px) saturate(180%)',
      borderBottom: '0.8px solid #f3f4f6',
      display: 'flex', justifyContent: 'center',
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        width: 1400, height: 82, padding: '0 32px',
      }}>
        {/* Logo */}
        <a href="/" style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
          <img
            src="/skin/images/logo.png"
            alt="Phil Rivers"
            style={{
              height: 44, width: 'auto', display: 'inline-block',
              filter: 'brightness(0) saturate(100%)',
              opacity: 0.88,
            }}
          />
        </a>

        {/* Spacer */}
        <div />

        {/* Right side: 新闻 + 联系我们 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
          <button
            onClick={() => navigate('/news-publications')}
            style={{
              display: 'flex', alignItems: 'center', gap: 7,
              height: 40, padding: '0 20px',
              fontSize: 13, fontWeight: 500, color: '#4a5565',
              background: 'rgba(255,255,255,0.6)',
              border: '0.8px solid rgba(0,0,0,0.06)',
              borderRadius: 9999, cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            className="floating-pill"
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#f0f5f2';
              e.currentTarget.style.color = '#2c5234';
              e.currentTarget.style.borderColor = 'rgba(70,139,88,0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.6)';
              e.currentTarget.style.color = '#4a5565';
              e.currentTarget.style.borderColor = 'rgba(0,0,0,0.06)';
            }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
            新闻
          </button>
          <button
            onClick={() => navigate('/about-careers')}
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              height: 40, padding: '0 20px',
              fontSize: 13, fontWeight: 500, color: '#fff',
              background: '#8c9baa', borderRadius: 9999,
              border: 'none', cursor: 'pointer',
              transition: 'background 0.2s',
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = '#7a8a99'}
            onMouseLeave={(e) => e.currentTarget.style.background = '#8c9baa'}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
            联系我们
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          style={{
            display: 'none', flexDirection: 'column', gap: 5, cursor: 'pointer',
            padding: 8, background: 'none', border: 'none', zIndex: 101,
          }}
        >
          <span style={{ display: 'block', width: 24, height: 2, background: '#111119' }} />
          <span style={{ display: 'block', width: 24, height: 2, background: '#111119' }} />
          <span style={{ display: 'block', width: 24, height: 2, background: '#111119' }} />
        </button>
      </div>

      {/* Mobile nav overlay */}
      {isMobileMenuOpen && (
        <nav style={{
          display: 'flex', flexDirection: 'column', position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: '#fff', padding: '100px 40px', gap: 16, zIndex: 100,
        }}>
          {floatingNavItems.map((item) => (
            <button
              key={item.key}
              onClick={() => handleNavClick(item.id)}
              style={{ fontSize: 18, fontWeight: 500, color: '#111119', background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer', padding: 0 }}
            >
              {item.zh}
            </button>
          ))}
          <button
            onClick={() => { navigate('/news-publications'); setIsMobileMenuOpen(false); }}
            style={{ fontSize: 18, fontWeight: 500, color: '#111119', background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer', padding: 0 }}
          >
            新闻
          </button>
          <button
            onClick={() => { navigate('/about-careers'); setIsMobileMenuOpen(false); }}
            style={{ fontSize: 18, fontWeight: 500, color: '#111119', background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer', padding: 0 }}
          >
            联系我们
          </button>
        </nav>
      )}
    </header>
  );
}
