import { useLocation } from 'react-router-dom';

export default function TechnologyBackground() {
  const location = useLocation();

  if (location.pathname !== '/technology') return null;

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 10000, pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', width: 800, height: 600, left: '-8%', top: '5%', borderRadius: '50%', background: 'rgba(70,139,88,0.25)', filter: 'blur(110px)' }} />
      <div style={{ position: 'absolute', width: 700, height: 500, right: '-5%', top: '20%', borderRadius: '50%', background: 'rgba(110,190,239,0.28)', filter: 'blur(100px)' }} />
      <div style={{ position: 'absolute', width: 600, height: 400, left: '25%', bottom: '25%', borderRadius: '50%', background: 'rgba(72,187,120,0.2)', filter: 'blur(90px)' }} />
      <div style={{ position: 'absolute', width: 500, height: 350, left: '5%', top: '55%', borderRadius: '50%', background: 'rgba(242,155,125,0.18)', filter: 'blur(85px)' }} />
    </div>
  );
}
