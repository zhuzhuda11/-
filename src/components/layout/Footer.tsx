import { motion } from 'framer-motion';

const spring = { type: 'spring' as const, stiffness: 120, damping: 18, mass: 0.6 };

export default function Footer() {
  return (
    <footer style={{
      position: 'relative',
      background: 'linear-gradient(180deg, #0b1929 0%, #0f2338 30%, #0a1628 100%)',
      color: '#e2e8f0',
      overflow: 'hidden',
    }}>
      {/* Ambient glow orbs */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        <div style={{
          position: 'absolute',
          top: '-20%', right: '-5%',
          width: 500, height: 500,
          background: 'radial-gradient(circle, rgba(70,139,88,0.06) 0%, transparent 70%)',
          borderRadius: '50%',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-30%', left: '-8%',
          width: 600, height: 600,
          background: 'radial-gradient(circle, rgba(110,190,239,0.05) 0%, transparent 70%)',
          borderRadius: '50%',
        }} />
        <div style={{
          position: 'absolute',
          top: '40%', left: '50%',
          width: 400, height: 400,
          background: 'radial-gradient(circle, rgba(70,139,88,0.03) 0%, transparent 60%)',
          borderRadius: '50%',
          transform: 'translate(-50%, -50%)',
        }} />
      </div>

      {/* Animated top gradient border */}
      <div style={{
        height: 2,
        background: 'linear-gradient(90deg, transparent 0%, #468b58 25%, #6ebeef 50%, #468b58 75%, transparent 100%)',
        backgroundSize: '200% 100%',
        animation: 'footerLineShimmer 4s ease-in-out infinite',
        opacity: 0.7,
      }} />

      {/* Main content */}
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: '80px 48px 64px',
        display: 'grid',
        gridTemplateColumns: '1.4fr 1fr 1fr',
        gap: 80,
        position: 'relative',
        zIndex: 1,
      }}>
        {/* Column 1: Brand + Legal */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={spring}
            style={{
              position: 'relative',
              display: 'inline-block',
            }}
          >
            {/* Logo glow */}
            <div style={{
              position: 'absolute',
              inset: '-30px -20px',
              background: 'radial-gradient(ellipse at center, rgba(70,139,88,0.12) 0%, transparent 70%)',
              pointerEvents: 'none',
            }} />
            <img
              src="/skin/images/logo.png"
              alt="Phil Rivers"
              style={{
                height: 44,
                filter: 'brightness(0) invert(1)',
                opacity: 0.95,
                position: 'relative',
              }}
            />
          </motion.div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <a
              href="https://beian.miit.gov.cn/"
              target="_blank"
              rel="nofollow"
              style={{
                fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
                fontSize: 13,
                fontWeight: 300,
                color: 'rgba(255,255,255,0.45)',
                textDecoration: 'none',
                transition: 'color 0.35s ease',
                letterSpacing: '0.02em',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = '#6ebeef'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.45)'; }}
            >
              京ICP备17032047号
            </a>
            <span style={{
              fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
              fontSize: 13,
              fontWeight: 300,
              color: 'rgba(255,255,255,0.35)',
              letterSpacing: '0.02em',
            }}>
              2019 北京哲源科技有限责任公司 版权所有
            </span>
          </div>
        </div>

        {/* Column 2: Contact */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ ...spring, delay: 0.1 }}
          style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
        >
          <span style={{
            fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
            fontSize: 11,
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.12em',
            color: 'rgba(255,255,255,0.3)',
          }}>
            Contact
          </span>
          <a
            href="mailto:support@philrivers.com"
            style={{
              fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
              fontSize: 16,
              fontWeight: 500,
              color: 'rgba(255,255,255,0.8)',
              textDecoration: 'none',
              transition: 'color 0.35s ease, transform 0.35s cubic-bezier(0.22, 0.61, 0.36, 1)',
              display: 'inline-block',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#6ebeef';
              e.currentTarget.style.transform = 'translateX(4px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'rgba(255,255,255,0.8)';
              e.currentTarget.style.transform = 'translateX(0)';
            }}
          >
            support@philrivers.com
          </a>
        </motion.div>

        {/* Column 3: Locations */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ ...spring, delay: 0.2 }}
          style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
        >
          <span style={{
            fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
            fontSize: 11,
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.12em',
            color: 'rgba(255,255,255,0.3)',
          }}>
            Locations
          </span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              { label: '北京', detail: '海淀 · 北京卫星制造厂科技园' },
              { label: '深圳', detail: '广东 · 深圳 · 微软科通大厦' },
            ].map((loc) => (
              <div
                key={loc.label}
                style={{
                  fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
                  fontSize: 14,
                  fontWeight: 300,
                  color: 'rgba(255,255,255,0.6)',
                  lineHeight: 1.7,
                  transition: 'color 0.35s ease, transform 0.35s cubic-bezier(0.22, 0.61, 0.36, 1)',
                  cursor: 'default',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'rgba(255,255,255,0.9)';
                  e.currentTarget.style.transform = 'translateX(4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'rgba(255,255,255,0.6)';
                  e.currentTarget.style.transform = 'translateX(0)';
                }}
              >
                <span style={{ fontWeight: 500, color: 'rgba(255,255,255,0.75)', marginRight: 6 }}>
                  {loc.label}
                </span>
                {loc.detail}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom separator */}
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: '0 48px 48px',
        position: 'relative',
        zIndex: 1,
      }}>
        <div style={{
          borderTop: '0.8px solid rgba(255,255,255,0.06)',
          paddingTop: 32,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <span style={{
            fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
            fontSize: 12,
            fontWeight: 300,
            color: 'rgba(255,255,255,0.25)',
            letterSpacing: '0.03em',
          }}>
            Phil Rivers Technology
          </span>
          <span style={{
            fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
            fontSize: 12,
            fontWeight: 300,
            color: 'rgba(255,255,255,0.25)',
            letterSpacing: '0.03em',
          }}>
            哲源科技
          </span>
        </div>
      </div>

      {/* Inject keyframes for the animated border */}
      <style>{`
        @keyframes footerLineShimmer {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>
    </footer>
  );
}
