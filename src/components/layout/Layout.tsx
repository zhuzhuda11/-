import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import GlobalBackground from '../effects/GlobalBackground';

const sideNavItems = [
  { zh: '核心技术', id: 'technology', key: 'tech' },
  { zh: '管线', id: 'pipeline', key: 'pipeline' },
];

function SideNav() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleClick = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/#' + id);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav style={{
      position: 'fixed', left: 32, top: '50%', transform: 'translateY(-50%)',
      zIndex: 90, display: 'flex', flexDirection: 'column', gap: 12,
    }}>
      {sideNavItems.map((item) => (
        <button
          key={item.key}
          onClick={() => handleClick(item.id)}
          style={{
            writingMode: 'vertical-rl',
            textOrientation: 'mixed',
            height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '10px 14px', borderRadius: 9999,
            fontSize: 13, fontWeight: 500, letterSpacing: 2,
            whiteSpace: 'nowrap', cursor: 'pointer',
            color: '#4a5565',
            background: 'rgba(255,255,255,0.7)',
            border: '0.8px solid rgba(0,0,0,0.05)',
            boxShadow: '0px 2px 10px rgba(0,0,0,0.025), 0px 1px 2px rgba(0,0,0,0.02)',
            backdropFilter: 'blur(16px)',
            transition: 'all 0.35s cubic-bezier(0.22, 0.61, 0.36, 1)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(240,245,242,0.9)';
            e.currentTarget.style.color = '#2c5234';
            e.currentTarget.style.boxShadow = '0px 4px 16px rgba(0,0,0,0.05)';
            e.currentTarget.style.borderColor = 'rgba(70,139,88,0.2)';
            e.currentTarget.style.transform = 'translateX(4px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.7)';
            e.currentTarget.style.color = '#4a5565';
            e.currentTarget.style.boxShadow = '0px 2px 10px rgba(0,0,0,0.025), 0px 1px 2px rgba(0,0,0,0.02)';
            e.currentTarget.style.borderColor = 'rgba(0,0,0,0.05)';
            e.currentTarget.style.transform = 'translateX(0)';
          }}
        >
          {item.zh}
        </button>
      ))}
    </nav>
  );
}

export default function Layout() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#fff' }}>
      {/* Global interactive background — large orbs following mouse */}
      <GlobalBackground />
      {/* Global ambient gradient atmosphere */}
      <div className="bg-gradient-atmosphere" />
      {/* Global noise texture overlay */}
      <div className="bg-noise-overlay" />
      <Header />
      <SideNav />
      <main style={{ flex: 1, background: '#fff', position: 'relative', zIndex: 1 }}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
