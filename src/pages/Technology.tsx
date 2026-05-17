import AmbientGlowOrbs from '../components/effects/AmbientGlowOrbs';
import HexGridBackground from '../components/effects/HexGridBackground';
import DnaHelixDecoration from '../components/effects/DnaHelixDecoration';
import BioDataFlow from '../components/effects/BioDataFlow';
import EcgWaveDecoration from '../components/effects/EcgWaveDecoration';
import TiltContainer from '../components/effects/TiltContainer';
import StaggerReveal from '../components/effects/StaggerReveal';
import ScrollReveal from '../components/effects/ScrollReveal';

export default function Technology() {
  return (
    <div style={{ background: '#c8e0d2' }}>
      {/* ===== SECTION 1: 核心技术介绍 ===== */}
      <section className="section" style={{ paddingTop: 160, position: 'relative', overflow: 'hidden', background: 'linear-gradient(180deg, #c8e0d2 0%, #b5d4c2 40%, #9fc8b0 100%)' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 80% 60% at 30% 20%, rgba(72,187,120,0.16) 0%, transparent 70%), radial-gradient(ellipse 60% 50% at 75% 70%, rgba(110,190,239,0.10) 0%, transparent 70%)', zIndex: 0 }} />
        <AmbientGlowOrbs />
        <HexGridBackground opacity={0.10} cellSize={50} />
        <BioDataFlow opacity={0.14} lineCount={5} />
        <DnaHelixDecoration side="left" opacity={0.09} width={280} height={650} />
        <DnaHelixDecoration side="right" opacity={0.08} width={240} height={550} color="#2c5234" />

        {/* Ecg wave at section bottom */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 0 }}>
          <EcgWaveDecoration position="bottom" opacity={0.06} color="#468b58" />
        </div>

        <div className="section-container" style={{ position: 'relative', zIndex: 1 }}>
          <ScrollReveal>
            <h2 className="section-heading">Technology 核心技术</h2>
            <div className="section-divider" />
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.15}>
            <p className="section-subtitle" style={{ maxWidth: 900 }}>
              我们革命性地将信息技术、人工智能技术和超级计算结合到生物医学和药物发现领域，并有效利用来自真实世界患者的多模态大数据和来自超过4000万篇生物医学文献的大知识，建立因果机制的模拟模型。
            </p>
          </ScrollReveal>

          <StaggerReveal staggerDelay={0.1} style={{ marginTop: 60 }}>
            <div className="tech-advantages">
              <div className="tech-adv-item">
                <div className="tech-adv-icon" style={{ background: '#eef6ff', color: '#6ebeef' }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                </div>
                <h4 className="tech-adv-title">精准模拟生物机制</h4>
              </div>
              <div className="tech-adv-item">
                <div className="tech-adv-icon" style={{ background: '#fff5f0', color: '#f29b7d' }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>
                </div>
                <h4 className="tech-adv-title">广泛的疾病和药物覆盖</h4>
              </div>
              <div className="tech-adv-item">
                <div className="tech-adv-icon" style={{ background: '#f0faf5', color: '#48bb78' }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10"/></svg>
                </div>
                <h4 className="tech-adv-title">深入理解疾病和靶点</h4>
              </div>
              <div className="tech-adv-item">
                <div className="tech-adv-icon" style={{ background: '#fffbe6', color: '#a88d3c' }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
                </div>
                <h4 className="tech-adv-title">高投资回报率 (ROI)</h4>
              </div>
            </div>
          </StaggerReveal>
        </div>
      </section>

      {/* ===== SECTION 2: 三大核心计算引擎 ===== */}
      <section className="section" style={{ position: 'relative', overflow: 'hidden', padding: '120px 0', background: 'linear-gradient(180deg, #a8caba 0%, #97bea8 50%, #a8ccb6 100%)' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 70% 50% at 20% 40%, rgba(72,187,120,0.18) 0%, transparent 70%), radial-gradient(ellipse 60% 40% at 80% 30%, rgba(110,190,239,0.12) 0%, transparent 70%)', zIndex: 0 }} />
        <HexGridBackground opacity={0.09} cellSize={60} />
        <BioDataFlow opacity={0.12} lineCount={4} color="#2c5234" />
        <DnaHelixDecoration side="right" opacity={0.08} width={300} height={600} color="#2c5234" />
        <AmbientGlowOrbs
          orbs={[
            { color: 'rgba(110,190,239,0.15)', size: 400, x: '70%', y: '30%', speed: -0.3, blur: 100 },
            { color: 'rgba(70,139,88,0.12)', size: 350, x: '15%', y: '60%', speed: 0.25, blur: 90 },
          ]}
        />

        {/* Ecg wave at section top */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 0 }}>
          <EcgWaveDecoration position="top" opacity={0.05} color="#6ebdef" />
        </div>

        <div className="section-container" style={{ position: 'relative', zIndex: 1 }}>
          <ScrollReveal>
            <span className="section-tag" style={{ textAlign: 'center', color: '#f29b7d' }}>CORE COMPUTATIONAL ENGINES</span>
            <h2 className="section-heading" style={{ textAlign: 'center' }}>三大核心计算引擎</h2>
            <p style={{ textAlign: 'center', color: '#999', marginBottom: 60 }}>构建生物医药研发的数字底座</p>
          </ScrollReveal>

          <StaggerReveal staggerDelay={0.12}>
            <div className="engines-grid">
              <TiltContainer maxTilt={6} scale={1.02}>
                <div className="engine-card">
                  <span className="card-number">/ 01</span>
                  <h3 style={{ fontSize: 30, fontWeight: 700, marginBottom: 16 }}>TWIRLS</h3>
                  <p style={{ fontSize: 16, color: '#666', lineHeight: 1.6 }}>
                    一体化知识驱动的人工智能药物发现引擎。基于100万+知识模型和500+算法，系统性识别致病关键因子和药物靶点。
                  </p>
                </div>
              </TiltContainer>
              <TiltContainer maxTilt={6} scale={1.02}>
                <div className="engine-card">
                  <span className="card-number">/ 02</span>
                  <h3 style={{ fontSize: 30, fontWeight: 700, marginBottom: 8 }}>DAGG</h3>
                  <p style={{ fontSize: 11, color: '#999', marginBottom: 8 }}>Damage Assessment of Genomic ShotGun</p>
                  <p style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>基因组霰弹枪损伤评估</p>
                  <p style={{ fontSize: 16, color: '#666', lineHeight: 1.6 }}>
                    全球首个且独有的基因组解读AI工具。使用个体基因组中的所有变异信息，能够描述个体化的细胞功能和信号通路活动图谱(APSPs)，有效将个体基因型与生理病理表型关联。
                  </p>
                </div>
              </TiltContainer>
              <TiltContainer maxTilt={6} scale={1.02}>
                <div className="engine-card">
                  <span className="card-number">/ 03</span>
                  <h3 style={{ fontSize: 30, fontWeight: 700, marginBottom: 16 }}>DPverse</h3>
                  <p style={{ fontSize: 16, color: '#666', lineHeight: 1.6 }}>
                    数字化患者平台，已构建20,000+癌症患者数字孪生模型，实现从患者数据到药物疗效预测的全流程模拟。
                  </p>
                </div>
              </TiltContainer>
            </div>
          </StaggerReveal>
        </div>
      </section>
    </div>
  );
}
