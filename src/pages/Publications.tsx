import { publicationsData } from '../data/publications';

export default function Publications() {
  return (
    <section className="section" style={{ paddingTop: 160, background: '#f8f9fb' }}>
      <div className="section-container">
        <h2 className="section-heading">Publications 学术出版物</h2>
        <div className="section-divider" />
        <p className="section-subtitle">
          哲源科技团队在国际顶尖学术期刊上发表的研究成果。
        </p>

        <div className="pub-years">
          {['2021', '2020', '2019'].map((year) => (
            <span key={year} className={`pub-year${year === '2021' ? ' active' : ''}`}>
              {year}
            </span>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {publicationsData.map((pub) => (
            <div key={pub.id} style={{
              display: 'flex', alignItems: 'flex-start', gap: 24, padding: 24,
              background: '#fff', borderRadius: 16, border: '1px solid #f0f0f0'
            }}>
              <span style={{
                flexShrink: 0, padding: '6px 14px', borderRadius: 20,
                background: '#6ebeef', color: '#fff', fontSize: 13, fontWeight: 600
              }}>
                {pub.year}
              </span>
              <div>
                <span style={{
                  display: 'inline-block', padding: '3px 10px', borderRadius: 10,
                  background: '#f0f0f0', color: '#999', fontSize: 11, fontWeight: 600, marginBottom: 8
                }}>
                  {pub.journal}
                </span>
                <h4 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>{pub.title}</h4>
                {pub.link && (
                  <a href={pub.link} target="_blank" rel="nofollow" style={{
                    fontSize: 13, color: '#6ebeef', fontWeight: 600, display: 'inline-block'
                  }}>
                    阅读论文 →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
