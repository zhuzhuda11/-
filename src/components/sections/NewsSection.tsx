import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { newsData } from '../../data/news';

export default function NewsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const cards = cardsRef.current?.querySelectorAll('.news-card');
    if (cards) {
      cards.forEach((card, index) => {
        setTimeout(() => {
          card.classList.add('visible');
        }, index * 100);
      });
    }
  }, []);

  return (
    <section className="news-section">
      <div className="container">
        <div className="section-header" ref={sectionRef}>
          <div>
            <h2 className="section-title">NEWS</h2>
            <p className="section-subtitle">公司动态</p>
          </div>
          <Link to="/news" className="view-all">
            查看全部
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>

        <div className="news-grid" ref={cardsRef}>
          {newsData.slice(0, 4).map((item) => (
            <article key={item.id} className="news-card">
              <div className="news-card-image">
                <img src={item.image} alt={item.title} />
                <span className="news-card-date">{item.date}</span>
              </div>
              <div className="news-card-content">
                <h3>{item.title}</h3>
                <p>{item.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}