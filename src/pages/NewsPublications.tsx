import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { newsData } from '../data/news';
import { publicationsData } from '../data/publications';
import ScrollReveal from '../components/effects/ScrollReveal';

const spring = { type: 'spring' as const, stiffness: 120, damping: 18, mass: 0.6 };

const newsGradients = [
  'linear-gradient(135deg, #e8f0e8 0%, #d4e4d4 30%, #b8d8c8 60%, #c8dde0 100%)',
  'linear-gradient(135deg, #e4ecf4 0%, #d0dde8 30%, #c4d4e8 60%, #d8e0ec 100%)',
  'linear-gradient(135deg, #ede4f0 0%, #ddd0e4 30%, #d0c8e0 60%, #e0d8ec 100%)',
  'linear-gradient(135deg, #f0ece4 0%, #e4dcd0 30%, #dcd4c8 60%, #ece4d8 100%)',
  'linear-gradient(135deg, #e8f0ec 0%, #d0e4d8 30%, #c8dcd4 60%, #d8e8e0 100%)',
  'linear-gradient(135deg, #e4e8f0 0%, #d4d8e4 30%, #c8d0e0 60%, #dce0ec 100%)',
  'linear-gradient(135deg, #f0e8ec 0%, #e4d4dc 30%, #dcc8d4 60%, #eadce4 100%)',
  'linear-gradient(135deg, #e8ecf0 0%, #d4dce4 30%, #c8d4e0 60%, #dce4ec 100%)',
  'linear-gradient(135deg, #ece8e4 0%, #e0d8d0 30%, #d8d0c4 60%, #e8e0d8 100%)',
  'linear-gradient(135deg, #e4ece8 0%, #d4e0d8 30%, #c8dcd0 60%, #d8e8dc 100%)',
];

function ArrowButton({
  dir, onClick,
}: { dir: 'left' | 'right'; onClick: () => void }) {
  const isLeft = dir === 'left';
  return (
    <button
      onClick={onClick}
      className={`news-arrow news-arrow-${dir}`}
      aria-label={isLeft ? 'Previous' : 'Next'}
      style={{
        position: 'absolute', [isLeft ? 'left' : 'right']: -20, top: '50%', transform: 'translateY(-50%)',
        zIndex: 10, width: 48, height: 48, borderRadius: '50%',
        background: 'rgba(255,255,255,0.9)', border: '0.8px solid rgba(0,0,0,0.08)',
        boxShadow: '0 2px 8px rgba(0,0,0,0.04)', cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#475569', fontSize: 18,
        transition: 'all 0.3s cubic-bezier(0.22, 0.61, 0.36, 1)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = '#2c5234';
        e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.06)'; e.currentTarget.style.transform = 'translateY(-50%) scale(1.06)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = 'rgba(255,255,255,0.9)'; e.currentTarget.style.color = '#475569';
        e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)'; e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
      }}
    >
      {isLeft ? (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      ) : (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      )}
    </button>
  );
}

function NewsCard({ item, gradient }: { item: typeof newsData[0]; gradient: string }) {
  return (
    <article
      style={{
        flexShrink: 0, width: 380, scrollSnapAlign: 'start',
        background: '#fff', borderRadius: 20,
        border: '0.8px solid rgba(0,0,0,0.05)', overflow: 'hidden',
        transition: 'all 0.4s cubic-bezier(0.22, 0.61, 0.36, 1)',
        cursor: 'pointer',
        boxShadow: '0px 1px 6px rgba(0,0,0,0.015)',
      }}
      className="news-card-enhanced"
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0px 8px 22px rgba(0,0,0,0.04)';
        e.currentTarget.style.borderColor = 'rgba(70,139,88,0.12)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0px 1px 6px rgba(0,0,0,0.015)';
        e.currentTarget.style.borderColor = 'rgba(0,0,0,0.05)';
      }}
    >
      <Link
        to={`/news/${item.id}`}
        style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column' }}
      >
        <div style={{
          height: 180,
          background: item.image ? `url(${item.image}) center/cover no-repeat` : gradient,
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(180deg, transparent 60%, rgba(255,255,255,0.3) 100%)',
          }} />
        </div>
        <div style={{ padding: '24px 28px 28px' }}>
          <div style={{
            fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 500, color: '#468b58',
            letterSpacing: 1.2, marginBottom: 14,
            display: 'flex', alignItems: 'center', gap: 8,
          }}>
            <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#468b58' }} />
            {item.date}
          </div>
          <h3 style={{
            fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
            fontSize: 17, fontWeight: 500, color: '#11181c', lineHeight: 1.5, marginBottom: 12,
            display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
          }}>
            {item.title}
          </h3>
          <p style={{
            fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
            fontSize: 14, fontWeight: 300, color: '#64748b', lineHeight: 1.65,
            display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
            marginBottom: 18,
          }}>
            {item.excerpt}
          </p>
          <div className="news-read-more" style={{
            display: 'flex', alignItems: 'center', gap: 6,
            fontSize: 13, fontWeight: 500, color: '#94a3b8', transition: 'color 0.3s ease',
          }}>
            阅读更多
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </div>
        </div>
      </Link>
    </article>
  );
}

function NewsCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const jumping = useRef(false);
  const cardWidth = 380 + 24;
  const total = newsData.length;

  // Clone-based infinite loop: [last] [0..n-1] [first]
  const displayItems = [newsData[total - 1], ...newsData, newsData[0]];

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el || jumping.current) return;
    const relMax = el.scrollWidth - el.clientWidth;

    if (el.scrollLeft < cardWidth / 2) {
      jumping.current = true;
      el.scrollTo({ left: relMax - cardWidth, behavior: 'instant' });
      requestAnimationFrame(() => { jumping.current = false; });
    } else if (el.scrollLeft > relMax - cardWidth / 2) {
      jumping.current = true;
      el.scrollTo({ left: cardWidth, behavior: 'instant' });
      requestAnimationFrame(() => { jumping.current = false; });
    }
  };

  const scroll = (dir: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    if (dir === 'left') {
      el.scrollBy({ left: -cardWidth, behavior: 'smooth' });
    } else {
      el.scrollBy({ left: cardWidth, behavior: 'smooth' });
    }
  };

  return (
    <div style={{ position: 'relative' }}>
      <style>{`.news-scroll-loop::-webkit-scrollbar { display: none; }`}</style>

      <ArrowButton dir="left" onClick={() => scroll('left')} />
      <ArrowButton dir="right" onClick={() => scroll('right')} />

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        style={{
          display: 'flex', gap: 24, overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          padding: '8px 0 16px', scrollbarWidth: 'none',
        }}
        className="news-scroll-loop"
      >
        {displayItems.map((item, idx) => (
          <NewsCard key={`${item.id}-${idx}`} item={item} gradient={newsGradients[item.id % newsGradients.length]} />
        ))}
      </div>
    </div>
  );
}

export default function NewsPublications() {
  return (
    <div style={{ background: '#fff' }}>
      {/* ===== PUBLICATIONS 学术出版物 SECTION ===== */}
      <section style={{ background: '#f4f7f6', padding: '160px 0 80px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', width: 400, height: 400, borderRadius: '50%', background: 'rgba(70,139,88,0.05)', filter: 'blur(100px)', right: 80, top: 0 }} />
        <div style={{ position: 'absolute', width: 300, height: 300, borderRadius: '50%', background: 'rgba(75,123,158,0.05)', filter: 'blur(80px)', left: 200, bottom: 0 }} />

        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 48px', position: 'relative', zIndex: 2 }}>
          <ScrollReveal>
            <h2 style={{
              fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
              fontSize: 44, fontWeight: 300, lineHeight: 1.11, letterSpacing: -1.1,
              color: '#11181c', textAlign: 'center', marginBottom: 12,
            }}>
              Publications <span style={{ color: '#2c5234', fontWeight: 400 }}>学术出版物</span>
            </h2>
            <div style={{ width: 48, height: 2, background: 'rgba(70,139,88,0.5)', margin: '0 auto 24px' }} />
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p style={{ textAlign: 'center', color: '#64748b', fontSize: 16, fontWeight: 300, marginBottom: 80 }}>
              哲源科技团队在国际顶尖学术期刊上发表的研究成果。
            </p>
          </ScrollReveal>

          {[2023, 2021].map((year, yearIdx) => {
            const yearPubs = publicationsData.filter((p) => p.year === year);
            if (yearPubs.length === 0) return null;
            return (
              <div key={year} style={{ display: 'flex', gap: 48, marginBottom: 64 }}>
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ ...spring, delay: yearIdx * 0.12 }}
                  style={{ flexShrink: 0, width: 134 }}
                >
                  <motion.div
                    whileHover={{ scale: 1.15 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15, mass: 0.5 }}
                    style={{ display: 'inline-block', cursor: 'default' }}
                  >
                    <div style={{
                      fontSize: 48, fontWeight: 200, color: '#2c5234',
                      letterSpacing: -1.2, lineHeight: 1, marginBottom: 12,
                      transition: 'color 0.35s cubic-bezier(0.22, 0.61, 0.36, 1)',
                    }}
                      className="year-number"
                    >
                      {year}
                    </div>
                  </motion.div>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: 32 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ ...spring, delay: yearIdx * 0.12 + 0.25, stiffness: 80, damping: 20 }}
                    style={{ height: 2, background: 'rgba(70,139,88,0.4)' }}
                  />
                </motion.div>

                <div style={{ flex: 1 }}>
                  {yearPubs.map((pub, i) => (
                    <motion.div
                      key={pub.id}
                      initial={{ opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ ...spring, delay: yearIdx * 0.12 + i * 0.07, stiffness: 100, damping: 22, mass: 0.4 }}
                      className="pub-row"
                      style={{
                        display: 'flex', alignItems: 'center', gap: 24,
                        padding: '28px 16px 28px 0',
                        borderBottom: i < yearPubs.length - 1 ? '0.8px solid rgba(0,0,0,0.05)' : 'none',
                        borderRadius: 12,
                        position: 'relative',
                        transition: 'all 0.4s cubic-bezier(0.22, 0.61, 0.36, 1)',
                        cursor: 'default',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(70,139,88,0.03)';
                        e.currentTarget.style.paddingLeft = '20px';
                        e.currentTarget.style.paddingRight = '0px';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.paddingLeft = '0px';
                        e.currentTarget.style.paddingRight = '0px';
                      }}
                    >
                      {/* Accent bar on hover */}
                      <div style={{
                        position: 'absolute', left: 0, top: '20%', height: '60%',
                        width: 3, borderRadius: '0 3px 3px 0',
                        background: '#468b58',
                        transform: 'scaleY(0)',
                        transition: 'transform 0.35s cubic-bezier(0.22, 0.61, 0.36, 1)',
                        opacity: 0.7,
                      }}
                        className="pub-accent-bar"
                      />

                      <div style={{ flex: 1 }}>
                        <h4 style={{
                          fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
                          fontSize: 18, fontWeight: 400, color: '#11181c',
                          lineHeight: 1.625, marginBottom: 12,
                          transition: 'color 0.4s cubic-bezier(0.22, 0.61, 0.36, 1)',
                        }}
                          className="pub-title"
                        >
                          {pub.title}
                        </h4>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <span style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: 11, fontWeight: 600, color: '#99a1af',
                            letterSpacing: 1.2, textTransform: 'uppercase',
                            padding: '3px 10px',
                            background: 'rgba(0,0,0,0.02)',
                            borderRadius: 4,
                            transition: 'all 0.4s cubic-bezier(0.22, 0.61, 0.36, 1)',
                          }}
                            className="pub-journal-tag"
                          >
                            期刊
                          </span>
                          <span style={{ width: 24, height: 1, background: '#d1d5dc' }} />
                          <span style={{
                            fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
                            fontSize: 14, fontStyle: 'italic', color: '#4a5565',
                            transition: 'color 0.4s cubic-bezier(0.22, 0.61, 0.36, 1)',
                          }}
                            className="pub-journal-name"
                          >
                            {pub.journal}
                          </span>
                        </div>
                      </div>

                      <motion.a
                        href={pub.link || '#'}
                        target={pub.link ? '_blank' : undefined}
                        rel="nofollow"
                        whileHover={{ scale: 1.12, backgroundColor: '#468b58', color: '#fff', borderColor: '#468b58' }}
                        whileTap={{ scale: 0.92 }}
                        style={{
                          width: 40, height: 40, borderRadius: '50%',
                          border: '0.8px solid rgba(0,0,0,0.08)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          flexShrink: 0, color: '#99a1af',
                          background: 'transparent',
                          cursor: pub.link ? 'pointer' : 'default',
                          opacity: pub.link ? 1 : 0.5,
                          transition: 'all 0.35s cubic-bezier(0.22, 0.61, 0.36, 1)',
                        }}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                          <polyline points="15 3 21 3 21 9" />
                          <line x1="10" y1="14" x2="21" y2="3" />
                        </svg>
                      </motion.a>
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}

          <div style={{
            fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
            fontSize: 14, fontWeight: 300, color: '#94a3b8',
            marginTop: 48, fontStyle: 'italic',
          }}>
            上述为团队成员发表的主要科研论文
          </div>
        </div>
      </section>

      {/* ===== NEWS 公司动态 SECTION ===== */}
      <section style={{ background: '#fafcfa', padding: '80px 0 120px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', width: 500, height: 500, borderRadius: '50%', background: 'rgba(70,139,88,0.03)', filter: 'blur(100px)', right: -100, top: '20%', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', width: 350, height: 350, borderRadius: '50%', background: 'rgba(110,190,239,0.03)', filter: 'blur(80px)', left: -80, bottom: '10%', pointerEvents: 'none' }} />

        <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 64px', position: 'relative', zIndex: 1 }}>
          <div style={{ marginBottom: 56, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <ScrollReveal direction="left">
              <div>
                <div style={{
                  fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, color: '#94a3b8',
                  letterSpacing: 4.8, textTransform: 'uppercase', marginBottom: 16,
                }}>
                  NEWS
                </div>
                <h2 style={{
                  fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
                  fontSize: 44, fontWeight: 300, lineHeight: 1, letterSpacing: -1.1,
                  color: '#11181c', margin: 0,
                }}>
                  公司<span style={{ fontWeight: 400, color: '#2c5234' }}>动态</span>
                </h2>
              </div>
            </ScrollReveal>
            <Link
              to="/news"
              style={{
                fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
                fontSize: 14, fontWeight: 500, color: '#468b58',
                textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8,
                transition: 'gap 0.35s cubic-bezier(0.22, 0.61, 0.36, 1)',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.gap = '14px'; }}
              onMouseLeave={(e) => { e.currentTarget.style.gap = '8px'; }}
            >
              查看全部
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
          </div>

          <ScrollReveal delay={0.1}>
            <NewsCarousel />
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
