import { newsData } from '../data/news';
import { Link } from 'react-router-dom';

export default function News() {
  return (
    <div className="page">
      <div className="head_h"></div>

      <section className="hero" style={{ minHeight: '40vh' }}>
        <div className="container">
          <div className="hero-content">
            <h4 style={{ color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '3px', marginBottom: '16px' }}>
              News
            </h4>
            <h1>公司动态</h1>
          </div>
        </div>
      </section>

      <section style={{ padding: '100px 0', background: '#fff' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '40px' }}>
            {newsData.map((item) => (
              <article key={item.id} style={{
                borderRadius: '16px', overflow: 'hidden', background: '#f8fafc',
                border: '1px solid #f0f0f0', transition: 'all 0.3s', cursor: 'pointer'
              }}>
                <div style={{ height: '200px', overflow: 'hidden', background: '#e0e0e0' }}>
                  <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '24px' }}>
                  <span style={{ fontSize: '12px', color: '#999', display: 'block', marginBottom: '12px' }}>{item.date}</span>
                  <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '12px', lineHeight: '1.5' }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '13px', color: '#999', lineHeight: '1.6', marginBottom: '16px' }}>
                    {item.excerpt}
                  </p>
                  <Link to={`/news/${item.id}`} style={{
                    fontSize: '12px', fontWeight: '600', color: 'var(--accent)', textDecoration: 'none'
                  }}>
                    阅读详情 →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}