import { useParams, Link } from 'react-router-dom';
import { newsData } from '../data/news';
import { ArrowLeft } from 'lucide-react';

export default function NewsDetail() {
  const { id } = useParams();
  const newsItem = newsData.find((item) => item.id === Number(id));

  if (!newsItem) {
    return (
      <div className="page" style={{ padding: '200px 0', textAlign: 'center' }}>
        <div className="container">
          <h1 style={{ fontSize: '32px', color: 'var(--text-light)', marginBottom: '20px' }}>新闻未找到</h1>
          <Link to="/news" style={{ color: 'var(--accent)', fontWeight: '600' }}>
            返回新闻列表
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="head_h"></div>

      <section style={{ padding: '80px 0' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <Link
            to="/news"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              color: 'var(--text-light)',
              marginBottom: '40px',
              transition: 'color 0.3s'
            }}
          >
            <ArrowLeft size={18} />
            返回新闻列表
          </Link>

          <article>
            <img
              src={newsItem.image}
              alt={newsItem.title}
              style={{
                width: '100%',
                height: '400px',
                objectFit: 'cover',
                borderRadius: '16px',
                marginBottom: '40px'
              }}
            />

            <div style={{ marginBottom: '24px' }}>
              <span
                style={{
                  display: 'inline-block',
                  padding: '8px 16px',
                  background: 'var(--primary-dark)',
                  color: '#fff',
                  borderRadius: '20px',
                  fontSize: '14px',
                  fontWeight: '600'
                }}
              >
                {newsItem.date}
              </span>
            </div>

            <h1 style={{ fontSize: '36px', fontWeight: '700', color: 'var(--primary-dark)', marginBottom: '24px', lineHeight: '1.3' }}>
              {newsItem.title}
            </h1>

            <p style={{ fontSize: '18px', color: 'var(--text-light)', lineHeight: '1.8' }}>
              {newsItem.excerpt}
            </p>

            <div style={{ marginTop: '60px', paddingTop: '40px', borderTop: '1px solid #e2e8f0' }}>
              <p style={{ color: 'var(--text-light)', fontSize: '14px' }}>
                北京哲源科技有限责任公司 | PHIL RIVERS TECHNOLOGY
              </p>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}