import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ParticlesBackground from '../components/effects/ParticlesBackground';
import ScrollReveal from '../components/effects/ScrollReveal';
import { SpringReveal, CharReveal } from '../components/effects/StaggerReveal';
import NetworkGraphVisual from '../components/effects/NetworkGraphVisual';
import MoleculeVisual from '../components/effects/MoleculeVisual';
import RadarVisual from '../components/effects/RadarVisual';
import MouseGlow from '../components/effects/MouseGlow';
import AmbientGlowOrbs from '../components/effects/AmbientGlowOrbs';
import BioDataFlow from '../components/effects/BioDataFlow';
import HexGridBackground from '../components/effects/HexGridBackground';
import DnaHelixDecoration from '../components/effects/DnaHelixDecoration';
import EcgWaveDecoration from '../components/effects/EcgWaveDecoration';

/** Engine card left column — icon + title + badge */
function EngineLeftColumn({ c, icon, subtitle, title, badgeIcon, badgeText }: {
  c: string; icon: React.ReactNode; subtitle: string; title: string; badgeIcon: React.ReactNode; badgeText: string;
}) {
  return (
    <div style={{ width: 422, flexShrink: 0 }}>
      <motion.div
        style={{
          width: 64, height: 64,
          background: `${c}10`, border: `0.8px solid ${c}22`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginBottom: 32, color: c,
          boxShadow: `0px 4px 20px ${c}15`,
        }}
        initial={{ rotateY: 90, scale: 0.8 }}
        animate={{
          rotateY: 0, scale: 1,
          boxShadow: [`0px 4px 20px ${c}15`, `0px 6px 32px ${c}28`, `0px 4px 20px ${c}15`],
        }}
        transition={{
          rotateY: { type: 'spring', stiffness: 150, damping: 14 },
          boxShadow: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
        }}
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1], rotate: [0, 3, 0, -3, 0] }}
          transition={{ scale: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' }, rotate: { duration: 4, repeat: Infinity, ease: 'easeInOut' } }}
        >{icon}</motion.div>
      </motion.div>
      <motion.p
        initial={{ x: -30, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.08 }}
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 11, fontWeight: 500, color: '#94a3b8',
          letterSpacing: 2.2, textTransform: 'uppercase', marginBottom: 14,
        }}
      >{subtitle}</motion.p>
      <motion.h3
        initial={{ x: -40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.14 }}
        style={{
          fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
          fontSize: 30, fontWeight: 300, color: c,
          letterSpacing: -0.75, lineHeight: 1.375, marginBottom: 20,
        }}
      >{title}</motion.h3>
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 150, damping: 14, delay: 0.22 }}
        whileHover={{ scale: 1.06, boxShadow: `0px 8px 24px ${c}20` }}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: '#fff', border: `0.8px solid ${c}22`,
          padding: '12px 20px',
          fontSize: 14, fontWeight: 500, color: '#11181c',
          boxShadow: `0px 2px 8px ${c}08`,
          cursor: 'default',
        }}
      >
        <motion.span
          animate={{ rotate: [0, 8, 0, -8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >{badgeIcon}</motion.span>
        {badgeText}
      </motion.div>
    </div>
  );
}

/** Engine card right column — tags + description */
function EngineRightColumn({ c, tags, desc }: { c: string; tags: string[]; desc: string }) {
  return (
    <div style={{
      flex: 1, borderLeft: '0.8px solid rgba(0,0,0,0.06)',
      paddingLeft: 65, display: 'flex', flexDirection: 'column', gap: 16,
    }}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.18 }}
        style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}
      >
        {tags.map((tag, i) => (
          <motion.span
            key={tag}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 160, damping: 14, delay: 0.2 + i * 0.07 }}
            whileHover={{ scale: 1.12, background: `${c}18`, borderColor: `${c}50`, y: -2 }}
            style={{
              padding: '6px 14px', cursor: 'default',
              background: '#fff', border: `0.8px solid ${c}28`,
              fontSize: 12, color: c,
              transition: 'all 0.2s ease',
            }}
          >{tag}</motion.span>
        ))}
      </motion.div>
      <motion.p
        initial={{ x: 40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 100, damping: 16, delay: 0.26 }}
        whileHover={{ color: '#334155' }}
        style={{
          fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
          fontSize: 18, fontWeight: 300, color: '#475569', lineHeight: 2,
          transition: 'color 0.35s ease',
        }}
      >{desc}</motion.p>
    </div>
  );
}

export default function Home() {
  const techTabs = [
    {
      key: 'precision' ,
      title: '精准模拟生物机制',
      accent: '#468b58',
      bgImage: `url('/platform-visual-01.png')`,
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>,
      points: [
        { zh: '模拟不是黑箱', en: 'Simulation is not a black box' },
        { zh: '信号通路活性的定量模拟', en: 'Quantitative simulation of signalling pathway activities' },
        { zh: '直观描述病因学和组织病理学', en: 'Intuitively describe etiology and pathology' },
      ]
    },
    {
      key: 'coverage' ,
      title: '广泛的疾病和药物覆盖',
      accent: '#4b7b9e',
      bgImage: `url('/platform-visual-02.png')`,
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>,
      points: [
        { label: '覆盖范围', desc: '30+种泛实体瘤' },
        { label: '疾病类型', desc: '自身免疫性疾病' },
        { label: '覆盖范围', desc: '100+种病理类型' },
        { label: '药物类型覆盖', desc: '小分子抑制剂/激动剂、单克隆抗体、双特异性抗体、融合蛋白、细胞治疗' },
      ]
    },
    {
      key: 'understanding' ,
      title: '深入理解疾病和靶点',
      accent: '#7c3aed',
      bgImage: `url('/platform-visual-03.png')`,
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10"/></svg>,
      points: [
        { label: '疾病层面', desc: '涵盖病因、病理学、易感人群特征、诊断、治疗、预后、随访等全生命周期分析。' },
        { label: '靶点层面', desc: '深入研究生物学机制、适应症、临床前研究、药物疗效和预后、耐药性改善、筛选药物敏感患者的生物标志物、基因组学证据、不良反应、药代动力学等关键维度。' },
      ]
    },
    {
      key: 'roi' ,
      title: '高投资回报率 (ROI)',
      accent: '#d6a84a',
      bgImage: `url('/hero-right-visual.png')`,
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
      points: [
        { label: '小样本量即高效', desc: '利用创新算法，只需小样本即可完成特定药物的作用机制(MOAs)和虚拟临床试验的精确模拟，大幅降低早期研发成本。' },
        { label: '无缝衔接湿实验', desc: '模拟结果直接反映底层真实的生物因果机制，能够自然、无缝地衔接湿实验验证，显著提升转化成功率。' },
      ]
    },
  ];

  const [activeTechTab, setActiveTechTab] = useState('precision');
  const [activeEngineTab, setActiveEngineTab] = useState('dagg');

  return (
    <div style={{ background: '#fff' }}>
      {/* ===== HERO SECTION ===== */}
      <section className="hero-section hero-enhanced" style={{ position: 'relative' }}>
        {/* Medical-tech ambient backgrounds */}
        <AmbientGlowOrbs />
        <HexGridBackground opacity={0.03} />
        <BioDataFlow opacity={0.1} lineCount={6} />

        {/* Molecular particle background */}
        <ParticlesBackground />

        {/* Enhanced orbit ring decorations */}
        <div className="orbit-ring" style={{ width: 800, height: 800, top: '50%', left: '50%', transform: 'translate(-50%, -50%)', borderWidth: 0.8 }} />
        <div className="orbit-ring" style={{ width: 700, height: 700, top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
        <div className="orbit-ring" style={{ width: 560, height: 560, top: '50%', left: '50%', transform: 'translate(-50%, -50%)', animationDuration: '100s', borderWidth: 0.4 }} />

        {/* Left blur + visual */}
        <div className="hero-blur-left" style={{ left: '105px', top: 'calc(50% - 80px)', transform: 'translateY(-50%)' }} />
        <div className="hero-visual-left" style={{ left: '93px', top: '50%', transform: 'translateY(-50%)' }}>
          <img src="/hero-left-visual.png" alt="" />
        </div>

        {/* Right blur + visual */}
        <div className="hero-blur-right" style={{ right: '100px', top: 'calc(50% - 140px)', transform: 'translateY(-50%)' }} />
        <div className="hero-visual-right" style={{ right: '93px', top: '50%', transform: 'translateY(-50%)' }}>
          <img src="/hero-right-visual.png" alt="" />
        </div>

        {/* Center content — spring-animated entrance */}
        <div className="hero-content">
          <SpringReveal direction="up" delay={0}>
            <div className="hero-tag-pill breathe-glow">
              <span className="hero-tag-dot accent-pulse" />
              <span className="hero-tag-text">前沿科技 驱动创新</span>
            </div>
          </SpringReveal>

          <SpringReveal direction="up" delay={0.15}>
            <div className="hero-decorative">
              <span className="hero-decor-line l" />
              <span className="hero-decor-symbol">&para;</span>
              <span className="hero-decor-line r" />
            </div>
          </SpringReveal>

          <h1
            className="hero-heading"
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
            }}
          >
            <CharReveal text="以数字生命技术" delay={0.2} staggerDelay={0.06} />
            <CharReveal text="洞察生命规律" delay={0.8} staggerDelay={0.08} />
          </h1>

          <SpringReveal direction="up" delay={0.4}>
            <div className="hero-desc">
              <p style={{ fontWeight: 100, color: '#8b9ab5', fontSize: 14, letterSpacing: '0.02em' }}>建立反映人类疾病病因和病理以及药物药理学和作用机制的数字模型，挖掘药物内在作用机制的数字化模拟平台。</p>
            </div>
          </SpringReveal>
        </div>

        {/* ECG wave decoration at bottom */}
        <EcgWaveDecoration position="bottom" opacity={0.06} />
      </section>

      {/* ===== 全链条计算平台 SECTION ===== */}
      <section className="section" style={{ padding: '160px 0', position: 'relative', overflow: 'hidden' }}>
        {/* Layered gradient backgrounds */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 0,
          background: `
            radial-gradient(ellipse 1000px 500px at 80% 20%, rgba(110,190,239,0.1), transparent 55%),
            radial-gradient(ellipse 800px 400px at 10% 60%, rgba(70,139,88,0.06), transparent 50%),
            radial-gradient(ellipse 700px 350px at 50% 85%, rgba(242,155,125,0.05), transparent 50%),
            linear-gradient(180deg, #fafcfb 0%, #fff 25%, #f8faf9 60%, #fff 100%)
          `,
        }} />
        <DnaHelixDecoration side="right" opacity={0.05} width={320} height={600} />
        <DnaHelixDecoration side="left" opacity={0.03} width={220} height={500} color="#6ebdef" />
        <HexGridBackground opacity={0.03} cellSize={50} />
        <BioDataFlow opacity={0.07} lineCount={4} />
        <AmbientGlowOrbs
          orbs={[
            { color: 'rgba(110,190,239,0.12)', size: 400, x: '75%', y: '10%', speed: -0.3, blur: 100 },
            { color: 'rgba(70,139,88,0.1)', size: 350, x: '15%', y: '55%', speed: 0.2, blur: 90 },
          ]}
        />

        {/* Ecg wave at section bottom */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 0 }}>
          <EcgWaveDecoration position="bottom" opacity={0.05} color="#468b58" />
        </div>

        <div className="section-container" style={{ maxWidth: 1400, position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', gap: 96, alignItems: 'flex-start', flexWrap: 'wrap' }}>
            {/* Left: Heading + Team card */}
            <div style={{ flexShrink: 0, width: 380 }}>
              <h2 style={{
                fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
                fontSize: 48, fontWeight: 300, lineHeight: 1.2, letterSpacing: -1.2,
                color: '#11181c', marginBottom: 0,
              }}>
                <CharReveal as="span" text="打通全链条" staggerDelay={0.04} />
                <br />
                <CharReveal as="span" text="重塑药物发现" delay={0.35} staggerDelay={0.045} style={{ fontWeight: 400 }} />
              </h2>
              <SpringReveal direction="left" delay={0.25}>
                <div className="divider-animate" style={{ height: 2, background: 'rgba(70,139,88,0.3)', marginTop: 32, marginBottom: 64 }} />
              </SpringReveal>

            </div>

            {/* Right: Numbered list — pop-out spring animation */}
            <div style={{ flex: 1, paddingTop: 24 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
                {[
                  { num: '01', title: '发现疾病潜在机制', desc: '深入解析复杂病理网络，精准定位致病源头' },
                  { num: '02', title: '研发全新治疗药物', desc: '依托计算驱动范式，突破传统成药性边界' },
                  { num: '03', title: '创新疾病诊断方法', desc: '构建多模态生物标志物模型，赋能精准医疗' },
                ].map((item, i) => (
                  <motion.div
                    key={item.num}
                    className="interactive-list-item"
                    initial={{ opacity: 0, scale: 0.82, y: 30 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3, margin: '-20px 0px' }}
                    transition={{ type: 'spring', stiffness: 140, damping: 16, mass: 0.7, delay: i * 0.12 }}
                    style={{ position: 'relative' }}
                  >
                    <div className="left-accent" />
                    <motion.div
                      className="ghost-number"
                      initial={{ scale: 0.6, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 14, delay: i * 0.12 + 0.1 }}
                      style={{
                        fontFamily: 'Georgia, serif', fontStyle: 'italic',
                        fontSize: 36, lineHeight: '40px', color: '#e2efe5',
                        marginBottom: 16, userSelect: 'none',
                      }}
                    >
                      {item.num}
                    </motion.div>
                    <h3 style={{
                      fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
                      fontSize: 24, fontWeight: 500, color: '#11181c',
                      lineHeight: '32px', marginBottom: 12,
                    }}>
                      {item.title}
                    </h3>
                    <p style={{
                      fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
                      fontSize: 16, fontWeight: 300, color: '#64748b',
                      lineHeight: '26px', maxWidth: 465,
                    }}>
                      {item.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 驱动医疗创新的全链条计算平台 SECTION ===== */}
      <section className="section" style={{ padding: '0 0 160px', position: 'relative' }}>
        {/* Background decorations — overflow hidden wrapper to clip blobs */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
          <div style={{ position: 'absolute', width: 900, height: 600, left: '-15%', top: '-15%', borderRadius: '50%', background: 'rgba(110,190,239,0.06)', filter: 'blur(140px)' }} />
          <div style={{ position: 'absolute', width: 800, height: 500, right: '-10%', top: '35%', borderRadius: '50%', background: 'rgba(70,139,88,0.05)', filter: 'blur(130px)' }} />
          <div style={{ position: 'absolute', width: 700, height: 400, left: '30%', bottom: '-10%', borderRadius: '50%', background: 'rgba(242,155,125,0.04)', filter: 'blur(120px)' }} />
        </div>

        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
          <AmbientGlowOrbs orbs={[
            { color: 'rgba(228,238,246,0.35)', size: 500, x: '0%', y: '15%', speed: 0.3, blur: 120 },
            { color: 'rgba(253,238,228,0.3)', size: 500, x: '80%', y: '70%', speed: -0.25, blur: 120 },
            { color: 'rgba(110,190,239,0.15)', size: 350, x: '50%', y: '50%', speed: 0.15, blur: 100 },
          ]} />
          <HexGridBackground opacity={0.025} />
        </div>
        <BioDataFlow opacity={0.05} lineCount={3} color="#6ebdef" />
        <DnaHelixDecoration side="right" opacity={0.03} width={260} height={500} />

        {/* Ecg wave at section top */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 0 }}>
          <EcgWaveDecoration position="top" opacity={0.04} color="#6ebdef" />
        </div>

        <div className="section-container" style={{ maxWidth: '100%', padding: 0, position: 'relative', zIndex: 1 }}>
          {/* Section heading */}
          <h2 style={{
            fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
            fontSize: 64, fontWeight: 300, lineHeight: 1.1, letterSpacing: -1.6,
            color: '#11181c', textAlign: 'center', marginBottom: 80,
          }}>
            <CharReveal text="驱动医疗创新的" /><br />
            <CharReveal text="全链条计算平台" as="span" style={{ fontWeight: 400, color: '#2c5234' }} />
          </h2>

          {/* Three stacking cards — sticky overlap */}
          <div style={{ position: 'relative' }}>
            {/* Card 1 */}
            <div className="platform-card" style={{
              position: 'sticky', top: 80,
              height: 'calc(100vh - 80px)', minHeight: 500,
              background: '#fff',
              boxShadow: '0 1px 20px rgba(0,0,0,0.03), 0 0 0 0.5px rgba(0,0,0,0.03)',
              zIndex: 1,
              display: 'flex', alignItems: 'center',
              overflow: 'hidden',
              transition: 'box-shadow 0.5s ease, background 0.5s ease',
            }}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const mx = (e.clientX - rect.left) / rect.width;
                const my = (e.clientY - rect.top) / rect.height;
                e.currentTarget.style.setProperty('--cmx', String(mx));
                e.currentTarget.style.setProperty('--cmy', String(my));
                e.currentTarget.style.boxShadow = `
                  ${(mx - 0.5) * 4}px ${(my - 0.5) * 6}px 24px rgba(0,0,0,0.04),
                  0 0 0 0.5px rgba(0,0,0,0.04),
                  inset 0 0 80px rgba(110,190,239,${0.005 + my * 0.015})
                `;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.setProperty('--cmx', '0.5');
                e.currentTarget.style.setProperty('--cmy', '0.5');
                e.currentTarget.style.boxShadow = '0 1px 20px rgba(0,0,0,0.03), 0 0 0 0.5px rgba(0,0,0,0.03)';
              }}
            >
              <ScrollReveal direction="left">
                <div className="platform-row" style={{ display: 'flex', gap: 64, alignItems: 'center', width: '100%', padding: '0 48px 0 96px' }}
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    e.currentTarget.style.setProperty('--mx', String((e.clientX - rect.left) / rect.width));
                    e.currentTarget.style.setProperty('--my', String((e.clientY - rect.top) / rect.height));
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.setProperty('--mx', '0.5');
                    e.currentTarget.style.setProperty('--my', '0.5');
                  }}
                >
                  <MouseGlow color="rgba(110,190,239,0.12)" size={280} style={{ width: 520, height: 390, flexShrink: 0 }}>
                    <NetworkGraphVisual />
                  </MouseGlow>
                  <div style={{ flex: 1, minWidth: 300 }}>
                    <div className="platform-num" style={{ fontSize: 12, fontWeight: 600, color: '#4b7b9e', letterSpacing: 4.8, marginBottom: 24, textTransform: 'uppercase' }}>
                      / 01
                    </div>
                    <h3 style={{
                      fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
                      fontSize: 40, fontWeight: 300, lineHeight: 1.2, letterSpacing: -1,
                      color: '#11181c', marginBottom: 32,
                    }}>
                      疾病与药物真实作用机制的<br />数字化仿真平台
                    </h3>
                    <div style={{ width: 48, height: 2, background: 'rgba(75,123,158,0.5)', marginBottom: 32 }} />
                    <p style={{
                      fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
                      fontSize: 18, fontWeight: 300, color: '#64748b', lineHeight: 1.625,
                    }}>
                      建立反映人类疾病的病因、病理、药物MOA的数字化模型，构建药物数字试验场。
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Card 2 */}
            <div className="platform-card" style={{
              position: 'sticky', top: 80,
              height: 'calc(100vh - 80px)', minHeight: 500,
              background: '#fff',
              boxShadow: '0 1px 20px rgba(0,0,0,0.03), 0 0 0 0.5px rgba(0,0,0,0.03)',
              zIndex: 2,
              display: 'flex', alignItems: 'center',
              overflow: 'hidden',
              transition: 'box-shadow 0.5s ease, background 0.5s ease',
            }}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const mx = (e.clientX - rect.left) / rect.width;
                const my = (e.clientY - rect.top) / rect.height;
                e.currentTarget.style.setProperty('--cmx', String(mx));
                e.currentTarget.style.setProperty('--cmy', String(my));
                e.currentTarget.style.boxShadow = `
                  ${(mx - 0.5) * 4}px ${(my - 0.5) * 6}px 24px rgba(0,0,0,0.04),
                  0 0 0 0.5px rgba(0,0,0,0.04),
                  inset 0 0 80px rgba(180,160,120,${0.005 + my * 0.015})
                `;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.setProperty('--cmx', '0.5');
                e.currentTarget.style.setProperty('--cmy', '0.5');
                e.currentTarget.style.boxShadow = '0 1px 20px rgba(0,0,0,0.03), 0 0 0 0.5px rgba(0,0,0,0.03)';
              }}
            >
              <ScrollReveal direction="right">
                <div className="platform-row" style={{ display: 'flex', gap: 64, alignItems: 'center', flexDirection: 'row-reverse', width: '100%', padding: '0 48px 0 180px' }}
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    e.currentTarget.style.setProperty('--mx', String((e.clientX - rect.left) / rect.width));
                    e.currentTarget.style.setProperty('--my', String((e.clientY - rect.top) / rect.height));
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.setProperty('--mx', '0.5');
                    e.currentTarget.style.setProperty('--my', '0.5');
                  }}
                >
                  <MouseGlow color="rgba(214,168,74,0.12)" size={280} style={{ width: 520, height: 390, flexShrink: 0 }}>
                    <MoleculeVisual />
                  </MouseGlow>
                  <div style={{ flex: 1, minWidth: 300 }}>
                    <div className="platform-num" style={{ fontSize: 12, fontWeight: 600, color: '#d6a84a', letterSpacing: 4.8, marginBottom: 24, textTransform: 'uppercase' }}>
                      / 02
                    </div>
                    <h3 style={{
                      fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
                      fontSize: 40, fontWeight: 300, lineHeight: 1.2, letterSpacing: -1,
                      color: '#11181c', marginBottom: 32,
                    }}>
                      系统性递呈全新靶点、全新药物MOA
                    </h3>
                    <div style={{ width: 48, height: 2, background: 'rgba(214,168,74,0.5)', marginBottom: 32 }} />
                    <p style={{
                      fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
                      fontSize: 18, fontWeight: 300, color: '#64748b', lineHeight: 1.625,
                    }}>
                      面向临床未满足需求，推进全新药物管线。
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Card 3 */}
            <div className="platform-card" style={{
              position: 'sticky', top: 80,
              height: 'calc(100vh - 80px)', minHeight: 500,
              background: '#fff',
              boxShadow: '0 1px 20px rgba(0,0,0,0.03), 0 0 0 0.5px rgba(0,0,0,0.03)',
              zIndex: 3,
              display: 'flex', alignItems: 'center',
              overflow: 'hidden',
              transition: 'box-shadow 0.5s ease, background 0.5s ease',
            }}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const mx = (e.clientX - rect.left) / rect.width;
                const my = (e.clientY - rect.top) / rect.height;
                e.currentTarget.style.setProperty('--cmx', String(mx));
                e.currentTarget.style.setProperty('--cmy', String(my));
                e.currentTarget.style.boxShadow = `
                  ${(mx - 0.5) * 4}px ${(my - 0.5) * 6}px 24px rgba(0,0,0,0.04),
                  0 0 0 0.5px rgba(0,0,0,0.04),
                  inset 0 0 80px rgba(160,140,120,${0.005 + my * 0.015})
                `;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.setProperty('--cmx', '0.5');
                e.currentTarget.style.setProperty('--cmy', '0.5');
                e.currentTarget.style.boxShadow = '0 1px 20px rgba(0,0,0,0.03), 0 0 0 0.5px rgba(0,0,0,0.03)';
              }}
            >
              <ScrollReveal direction="left">
                <div className="platform-row" style={{ display: 'flex', gap: 64, alignItems: 'center', width: '100%', padding: '0 48px 0 96px' }}
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    e.currentTarget.style.setProperty('--mx', String((e.clientX - rect.left) / rect.width));
                    e.currentTarget.style.setProperty('--my', String((e.clientY - rect.top) / rect.height));
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.setProperty('--mx', '0.5');
                    e.currentTarget.style.setProperty('--my', '0.5');
                  }}
                >
                  <MouseGlow color="rgba(163,115,86,0.12)" size={280} style={{ width: 520, height: 390, flexShrink: 0 }}>
                    <RadarVisual />
                  </MouseGlow>
                  <div style={{ flex: 1, minWidth: 300 }}>
                    <div className="platform-num" style={{ fontSize: 12, fontWeight: 600, color: '#a37356', letterSpacing: 4.8, marginBottom: 24, textTransform: 'uppercase' }}>
                      / 03
                    </div>
                    <h3 style={{
                      fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
                      fontSize: 40, fontWeight: 300, lineHeight: 1.2, letterSpacing: -1,
                      color: '#11181c', marginBottom: 32,
                    }}>
                      虚拟临床试验
                    </h3>
                    <div style={{ width: 48, height: 2, background: 'rgba(163,115,86,0.5)', marginBottom: 32 }} />
                    <p style={{
                      fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
                      fontSize: 18, fontWeight: 300, color: '#64748b', lineHeight: 1.625,
                    }}>
                      精准评估药物靶点，精准模拟药物疗效，精准锁定优势适应症，精准预测响应患者。
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TECHNOLOGY 核心技术 SECTION ===== */}
      <section className="section" id="technology" style={{ background: 'linear-gradient(180deg, #f6faf8 0%, #eff6f2 40%, #e8f2ec 100%)', borderTop: '0.8px solid rgba(0,0,0,0.02)', padding: 0, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 70% 50% at 30% 30%, rgba(72,187,120,0.06) 0%, transparent 70%), radial-gradient(ellipse 50% 40% at 75% 65%, rgba(110,190,239,0.04) 0%, transparent 70%)', zIndex: 0, pointerEvents: 'none' }} />
        <HexGridBackground opacity={0.05} cellSize={55} />
        {/* Tech heading area */}
        <div style={{ position: 'relative', padding: '96px 0 0' }}>
          <div style={{ position: 'absolute', width: 500, height: 500, borderRadius: '50%', background: 'rgba(72,187,120,0.07)', filter: 'blur(100px)', opacity: 0.6, right: 0, top: 0, pointerEvents: 'none' }} />
          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 107px', position: 'relative', zIndex: 1 }}>
            <SpringReveal direction="up">
              <h2 style={{
                fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
                fontSize: 44, fontWeight: 300, lineHeight: 1.11, letterSpacing: -1.1,
                color: '#11181c', marginBottom: 12,
              }}>
                Technology <span style={{ fontWeight: 400, color: '#2c5234' }}>核心技术</span>
              </h2>
              <div style={{ width: 48, height: 2, background: 'rgba(70,139,88,0.5)', marginBottom: 32 }} />
            </SpringReveal>
            <SpringReveal direction="up" delay={0.15}>
              <p style={{
                fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
                fontSize: 20, fontWeight: 300, color: '#64748b', lineHeight: 1.625, maxWidth: 896,
              }}>
                我们革命性地将信息技术、人工智能技术和超级计算结合到生物医学和药物发现领域，并有效利用来自真实世界患者的多模态大数据和来自超过4000万篇生物医学文献的大知识，建立因果机制的模拟模型。
              </p>
            </SpringReveal>
          </div>
        </div>

        {/* Tab content area */}
        <div style={{
          background: '#fff', borderTop: '0.8px solid rgba(0,0,0,0.02)',
          borderBottom: '0.8px solid rgba(0,0,0,0.02)',
          padding: '48px 60px',
          marginTop: 64,
        }}>
          <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', gap: 48, padding: '0 48px' }}>
            {/* Left: Tab buttons */}
            <div style={{ width: 418, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {techTabs.map((tab) => {
                const isActive = activeTechTab === tab.key;
                const c = tab.accent;
                return (
                  <motion.div
                    key={tab.key}
                    onClick={() => setActiveTechTab(tab.key)}
                    className="tactile-hover"
                    style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      height: 70, padding: '0 25px', borderRadius: 16, cursor: 'pointer',
                      background: isActive ? `${c}0D` : 'transparent',
                      border: isActive ? `0.8px solid ${c}33` : '0.8px solid transparent',
                      transition: 'all 0.35s cubic-bezier(0.22, 0.61, 0.36, 1)',
                      position: 'relative',
                    }}
                    whileHover={{ scale: 1.03, x: 8 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {/* Active glow */}
                    {isActive && (
                      <motion.div
                        layoutId="techTabGlow"
                        style={{
                          position: 'absolute', inset: -1, borderRadius: 16,
                          background: `linear-gradient(135deg, ${c}14, ${c}08)`,
                          zIndex: -1,
                        }}
                        transition={{ type: 'spring', stiffness: 200, damping: 22 }}
                      />
                    )}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                      <motion.div
                        animate={{
                          color: isActive ? c : '#94a3b8',
                          scale: isActive ? [1.15, 1.22, 1.15] : [1, 1.06, 1],
                          rotate: isActive ? [0, 3, 0, -3, 0] : 0,
                        }}
                        transition={{
                          scale: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' },
                          rotate: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
                        }}
                        style={{ width: 20, height: 20, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      >
                        {tab.icon}
                      </motion.div>
                      <span style={{
                        fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
                        fontSize: 18, fontWeight: 500, color: isActive ? c : '#64748b',
                        transition: 'color 0.35s ease',
                      }}>
                        {tab.title}
                      </span>
                    </div>
                    <motion.svg
                      width="20" height="20" viewBox="0 0 24 24" fill="none"
                      stroke={isActive ? c : '#94a3b8'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                      animate={{
                        x: isActive ? [4, 8, 4] : [0, 3, 0],
                        opacity: isActive ? [1, 0.7, 1] : [0.5, 0.8, 0.5],
                      }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </motion.svg>
                  </motion.div>
                );
              })}
            </div>

            {/* Right: Detail card */}
            <div style={{ flex: 1, position: 'relative', minHeight: 620 }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTechTab}
                  initial={{ x: -300, opacity: 0, scale: 0.92 }}
                  animate={{ x: 0, opacity: 1, scale: 1 }}
                  exit={{ x: 100, opacity: 0, scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 100, damping: 16, mass: 0.8 }}
                  style={{
                    position: 'absolute', inset: 0,
                    padding: 48,
                    overflow: 'hidden',
                  }}
                >
                  {(() => {
                    const tab = techTabs.find(t => t.key === activeTechTab)!;
                    const c = tab.accent;
                    return (
                      <>
                        {/* Background image with gradient fade */}
                        <div style={{
                          position: 'absolute', inset: 0, zIndex: 0,
                          backgroundImage: tab.bgImage,
                          backgroundSize: 'cover', backgroundPosition: 'center',
                          opacity: 0.12,
                          maskImage: 'linear-gradient(to right, black 30%, transparent 85%)',
                          WebkitMaskImage: 'linear-gradient(to right, black 30%, transparent 85%)',
                        }} />
                        {/* Color tint overlay */}
                        <div style={{
                          position: 'absolute', inset: 0, zIndex: 0,
                          background: `linear-gradient(150deg, ${c}0d 0%, ${c}06 30%, ${c}02 70%, #fff 100%)`,
                        }} />
                        {/* Card border + shadow */}
                        <div style={{
                          position: 'absolute', inset: 0, zIndex: -1,
                          border: `0.8px solid ${c}1a`,
                          boxShadow: `0px 4px 20px ${c}08, 0px 1px 4px rgba(0,0,0,0.02)`,
                          pointerEvents: 'none',
                        }} />

                        {/* Content layer */}
                        <div style={{ position: 'relative', zIndex: 1 }}>
                          {/* Icon box */}
                          <motion.div
                            style={{
                              width: 64, height: 64, borderRadius: 20,
                              background: `${c}14`, border: `0.8px solid ${c}22`,
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              boxShadow: `0px 2px 12px ${c}10`,
                              marginBottom: 32, color: c,
                            }}
                            initial={{ rotateY: 90 }}
                            animate={{
                              rotateY: 0,
                              boxShadow: [
                                `0px 2px 12px ${c}10`,
                                `0px 4px 20px ${c}1a`,
                                `0px 2px 12px ${c}10`,
                              ],
                            }}
                            transition={{
                              rotateY: { type: 'spring', stiffness: 150, damping: 14, delay: 0.05 },
                              boxShadow: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
                            }}
                          >
                            <motion.div
                              animate={{
                                scale: [1, 1.1, 1],
                                rotate: [0, 4, 0, -4, 0],
                              }}
                              transition={{
                                scale: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
                                rotate: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
                              }}
                              style={{ width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            >
                              {tab.icon}
                            </motion.div>
                          </motion.div>

                          {/* Title */}
                          <motion.h3
                            style={{
                              fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
                              fontSize: 30, fontWeight: 400, color: '#11181c',
                              lineHeight: 1.2, marginBottom: 32,
                            }}
                            initial={{ x: -40, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.1 }}
                          >
                            {tab.title}
                          </motion.h3>

                          {/* Bullet points */}
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                            {tab.points.map((pt: any, i: number) => (
                              <motion.div
                                key={i}
                                style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}
                                initial={{ x: -60, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.18 + i * 0.08 }}
                              >
                                <motion.div
                                  style={{
                                    width: 32, height: 32, borderRadius: '50%',
                                    background: `${c}18`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    flexShrink: 0, marginTop: 4, position: 'relative',
                                  }}
                                  whileHover={{ scale: 1.35, background: `${c}40` }}
                                  animate={{
                                    scale: [1, 1.08, 1],
                                    boxShadow: [
                                      `0 0 0 0 ${c}28`,
                                      `0 0 0 8px ${c}00`,
                                      `0 0 0 0 ${c}00`,
                                    ],
                                  }}
                                  transition={{
                                    duration: 3 + i * 0.7,
                                    repeat: Infinity,
                                    ease: 'easeInOut',
                                    delay: i * 0.9,
                                  }}
                                >
                                  <motion.div
                                    style={{ width: 10, height: 10, borderRadius: '50%', background: c }}
                                    animate={{
                                      scale: [1, 1.45, 1],
                                      opacity: [0.7, 1, 0.7],
                                    }}
                                    transition={{
                                      duration: 2.2 + i * 0.5,
                                      repeat: Infinity,
                                      ease: 'easeInOut',
                                      delay: i * 0.7,
                                    }}
                                  />
                                </motion.div>
                                <div>
                                  {pt.label ? (
                                    <>
                                      <div style={{
                                        fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
                                        fontSize: 16, fontWeight: 600, color: c,
                                        lineHeight: '24px', marginBottom: 6,
                                      }}>
                                        {pt.label}
                                      </div>
                                      <div style={{
                                        fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
                                        fontSize: 16, fontWeight: 300, color: '#64748b',
                                        lineHeight: '26px',
                                      }}>
                                        {pt.desc}
                                      </div>
                                    </>
                                  ) : (
                                    <>
                                      <div style={{
                                        fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
                                        fontSize: 18, fontWeight: 500, color: '#11181c',
                                        lineHeight: '28px', marginBottom: 4,
                                      }}>
                                        {pt.zh}
                                      </div>
                                      <div style={{
                                        fontFamily: "'Inter', sans-serif",
                                        fontSize: 16, fontWeight: 300, color: '#64748b',
                                        lineHeight: '24px',
                                      }}>
                                        {pt.en}
                                      </div>
                                    </>
                                  )}
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </>
                    );
                  })()}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CORE COMPUTATIONAL ENGINES ===== */}
      <section className="section" id="engines" style={{ background: 'linear-gradient(180deg, #f2f7f4 0%, #eaf2ed 50%, #f0f5f2 100%)', padding: '112px 0', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 45% at 25% 40%, rgba(72,187,120,0.06) 0%, transparent 70%), radial-gradient(ellipse 50% 35% at 80% 30%, rgba(110,190,239,0.04) 0%, transparent 70%)', zIndex: 0, pointerEvents: 'none' }} />
        <DnaHelixDecoration side="left" opacity={0.04} width={280} height={550} color="#468b58" />
        <HexGridBackground opacity={0.04} cellSize={50} />
        {/* Background glow */}
        <div style={{ position: 'absolute', width: 600, height: 600, borderRadius: '50%', background: 'rgba(72,187,120,0.08)', filter: 'blur(140px)', opacity: 0.5, right: -100, top: '15%', pointerEvents: 'none' }} />

        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 48px', position: 'relative', zIndex: 1 }}>
          {/* Heading */}
          <ScrollReveal>
            <div style={{ textAlign: 'center', marginBottom: 12 }}>
              <span style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 12, fontWeight: 600, color: '#94a3b8',
                letterSpacing: 4.8, textTransform: 'uppercase',
              }}>
                CORE COMPUTATIONAL ENGINES
              </span>
            </div>
            <h2 style={{
              fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
              fontSize: 48, fontWeight: 300, lineHeight: 1, letterSpacing: -1.2,
              color: '#11181c', textAlign: 'center', marginBottom: 20,
            }}>
              三大核心<span style={{ fontWeight: 400, color: '#2c5234' }}>计算引擎</span>
            </h2>
            <div style={{ width: 48, height: 2, background: 'rgba(70,139,88,0.5)', margin: '0 auto 20px' }} />
            <p style={{
              fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
              fontSize: 16, fontWeight: 300, color: '#64748b',
              textAlign: 'center', lineHeight: '24px',
            }}>
              构建生物医药研发的数字底座
            </p>
          </ScrollReveal>

          {/* Engine tabs */}
          <div style={{
            borderTop: '0.8px solid rgba(0,0,0,0.06)',
            marginTop: 56, paddingTop: 32,
          }}>
            {/* Tab header row */}
            <motion.div style={{ display: 'flex', position: 'relative' }}>
              {[
                { key: 'twirls', name: 'TWIRLS', num: '/ 01', accent: '#468b58', sub: '棍棍' },
                { key: 'dagg', name: 'DAGG', num: '/ 02', accent: '#4b7b9e', sub: '' },
                { key: 'dpverse', name: 'DPverse', num: '/ 03', accent: '#7c6ba0', sub: '' },
              ].map((eng) => {
                const isActive = activeEngineTab === eng.key;
                const c = eng.accent;
                return (
                  <motion.div
                    key={eng.key}
                    onClick={() => setActiveEngineTab(eng.key)}
                    style={{
                      flex: 1, cursor: 'pointer', position: 'relative',
                      borderTop: `2px solid ${isActive ? c : 'transparent'}`,
                      marginTop: -2, paddingTop: 20, paddingBottom: 12,
                    }}
                    whileHover={{ background: `${c}06` }}
                    transition={{ duration: 0.35, ease: [0.22, 0.61, 0.36, 1] }}
                  >
                    {/* Active glow bar */}
                    {isActive && (
                      <motion.div
                        layoutId="engineTabGlow"
                        style={{
                          position: 'absolute', top: -2, left: 0, right: 0, height: 2,
                          background: `linear-gradient(90deg, transparent, ${c}, transparent)`,
                          boxShadow: `0 0 12px ${c}60, 0 0 4px ${c}80`,
                        }}
                        transition={{ type: 'spring', stiffness: 200, damping: 22 }}
                      />
                    )}
                    <motion.div
                      animate={{
                        color: isActive ? c : '#94a3b8',
                        scale: isActive ? 1.05 : 1,
                      }}
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 12, fontWeight: 600,
                        letterSpacing: 3.6, marginBottom: 12,
                      }}
                    >
                      {eng.num}
                    </motion.div>
                    <div style={{
                      fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
                      fontSize: 30, fontWeight: isActive ? 400 : 300,
                      color: isActive ? '#11181c' : '#94a3b8',
                      letterSpacing: -0.75,
                      display: 'flex', alignItems: 'flex-start', gap: 4,
                      transition: 'color 0.35s ease',
                    }}>
                      <motion.span
                        animate={{ scale: isActive ? 1.04 : 1 }}
                        transition={{ type: 'spring', stiffness: 150, damping: 14 }}
                      >
                        {eng.name}
                      </motion.span>
                      {eng.sub && (
                        <motion.span
                          animate={{ opacity: isActive ? 0.7 : 0.4, y: isActive ? 0 : 2 }}
                          style={{
                            fontSize: 11, fontWeight: 400, color: isActive ? '#94a3b8' : '#c0c8d0',
                            lineHeight: 1,
                          }}
                        >{eng.sub}</motion.span>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Active engine content */}
            <div style={{ display: 'flex', gap: 64, marginTop: 32, minHeight: 300 }}>
              <AnimatePresence mode="wait">
                {/* TWIRLS */}
                {activeEngineTab === 'twirls' && (
                  <motion.div
                    key="twirls"
                    initial={{ x: -200, opacity: 0, scale: 0.94 }}
                    animate={{ x: 0, opacity: 1, scale: 1 }}
                    exit={{ x: 100, opacity: 0, scale: 0.96 }}
                    transition={{ type: 'spring', stiffness: 100, damping: 16, mass: 0.8 }}
                    style={{ display: 'flex', gap: 64, width: '100%' }}
                  >
                    <EngineLeftColumn c="#468b58" icon={
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                    } subtitle="生物医学文献处理算法大规模生物医学知识AI平台" title="一体化AI药物发现引擎" badgeIcon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/></svg>} badgeText="百万+知识模型库" />
                    <EngineRightColumn c="#468b58" tags={['知识驱动AI引擎', '500+算法模型', '靶点发现平台']} desc="构建生物医学知识超脑，感知目标药物或目标疾病相关文献，将其他领域的知识成功迁移至目标领域，为目标药物找出新MOA和新适应症，为目标疾病找出新发病机制、找出新有效药物。" />
                  </motion.div>
                )}

                {/* DAGG */}
                {activeEngineTab === 'dagg' && (
                  <motion.div
                    key="dagg"
                    initial={{ x: -200, opacity: 0, scale: 0.94 }}
                    animate={{ x: 0, opacity: 1, scale: 1 }}
                    exit={{ x: 100, opacity: 0, scale: 0.96 }}
                    transition={{ type: 'spring', stiffness: 100, damping: 16, mass: 0.8 }}
                    style={{ display: 'flex', gap: 64, width: '100%' }}
                  >
                    <EngineLeftColumn c="#4b7b9e" icon={
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/><circle cx="12" cy="8" r="2"/><circle cx="12" cy="16" r="2"/></svg>
                    } subtitle="Damage Assessment of Genomic ShotGun" title="基因组霰弹枪损伤评估" badgeIcon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>} badgeText="500+ APSP模型" />
                    <EngineRightColumn c="#4b7b9e" tags={['基因组霰弹枪损伤评估算法', '细胞功能定量评估AI平台']} desc="全球首个且独有的基因组解读AI工具。使用个体基因组中的所有变异信息，能够描述个体化的细胞功能和信号通路活动图谱（APSPs），有效将个体基因型与生理病理表型关联。它只需要小样本量就能识别特定疾病的关键特征，支持新适应症和优势人群的筛选，并高度确定性地预测疗效。" />
                  </motion.div>
                )}

                {/* DPverse */}
                {activeEngineTab === 'dpverse' && (
                  <motion.div
                    key="dpverse"
                    initial={{ x: -200, opacity: 0, scale: 0.94 }}
                    animate={{ x: 0, opacity: 1, scale: 1 }}
                    exit={{ x: 100, opacity: 0, scale: 0.96 }}
                    transition={{ type: 'spring', stiffness: 100, damping: 16, mass: 0.8 }}
                    style={{ display: 'flex', gap: 64, width: '100%' }}
                  >
                    <EngineLeftColumn c="#7c6ba0" icon={
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
                    } subtitle="泛癌种功能数字化病人库MOA虚拟平台" title="数字化患者平台" badgeIcon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>} badgeText="2W+泛癌种数字化病人" />
                    <EngineRightColumn c="#7c6ba0" tags={['患者数字孪生', '疗效预测模拟', '全流程数据整合']} desc="实现了泛癌种患者的遗传信息和肿瘤基因组信息的信号通路活性图谱化。用于在虚拟临床试验中测试：各种药物的MOA模型，在不同癌种下统计响应各种药物机制患者的比例，为各种药物提前预判适应症和患者画像。" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PIPELINE 管线 SECTION ===== */}
      <section className="section" id="pipeline" style={{ background: '#fbfcfb', borderTop: '0.8px solid rgba(0,0,0,0.02)', position: 'relative', overflow: 'hidden' }}>
        <BioDataFlow opacity={0.07} lineCount={5} color="#468b58" />
        <HexGridBackground opacity={0.025} cellSize={48} color="#468b58" />
        <div className="vignette-radial" />
        <div className="section-container" style={{ position: 'relative', zIndex: 1 }}>
          <ScrollReveal>
            <h2 className="section-heading">
              Pipeline <span style={{ color: '#2c5234', fontWeight: 400 }}>管线</span>
            </h2>
            <div style={{ width: 48, height: 2, background: 'rgba(70,139,88,0.5)', marginBottom: 24 }} />
            <p className="section-subtitle" style={{ marginBottom: 4 }}>
              推动以机制和患者为中心的医学研发新范式
            </p>
            <p style={{ fontSize: 14, color: '#8c9bab', marginBottom: 60 }}>
              Drive the new paradigm of mechanism and patient centered medical research and development
            </p>
          </ScrollReveal>

          {/* 自主研发药物管线 */}
          <ScrollReveal delay={0.1}>
            <div className="gradient-border-top" style={{
              background: '#fff', border: '0.8px solid rgba(0,0,0,0.04)',
              boxShadow: '0px 4px 16px -4px rgba(0,0,0,0.02)', marginBottom: 48, overflow: 'hidden'
            }}>
              <div style={{
                background: '#f8fbf9', borderBottom: '0.8px solid rgba(0,0,0,0.03)',
                padding: '20px 40px', fontSize: 20, fontWeight: 500, color: '#2c5234'
              }}>
                自主研发药物管线
              </div>
              <div style={{ padding: '40px', position: 'relative' }}>
                <div className="data-scan-line" />
                {/* Column headers */}
                <div style={{
                  display: 'flex', alignItems: 'flex-start', gap: 0, marginBottom: 16,
                  borderBottom: '0.8px solid rgba(0,0,0,0.05)', paddingBottom: 12,
                  fontSize: 12, fontWeight: 500, color: '#64748b', letterSpacing: 0.7,
                }}>
                  <div style={{ width: 190 }}>适应症</div>
                  <div style={{ width: 87, textAlign: 'center' }}>药物类型</div>
                  <div style={{ width: 190, textAlign: 'center' }}>项目编号</div>
                  <div style={{ flex: 1, display: 'flex' }}>
                    {['数据驱动靶点发现','靶点确认','临床前研究','IND','临床I期','临床II期','临床III期','NDA/BLA'].map(s => (
                      <div key={s} style={{ flex: 1, textAlign: 'center' }}>{s}</div>
                    ))}
                  </div>
                </div>

                {/* Pipeline rows */}
                {[
                  { disease: '胰腺癌', type: '小分子', code: 'ZY0001', progress: 5 },
                  { disease: '泛癌肿', type: '大分子', code: 'ZY0002', progress: 3 },
                  { disease: 'CNS肿瘤等', type: '小分子', code: 'ZY0003', progress: 3 },
                  { disease: '脊索瘤等', type: '小分子', code: 'ZY0004', progress: 3 },
                  { disease: '肝癌等', type: '大分子', code: 'ZY0005', progress: 3 },
                  { disease: '肝癌等', type: '大分子', code: 'ZY0006', progress: 3 },
                ].map((row, i) => (
                  <div key={i} className="pipeline-row pipeline-row-enhanced" style={{
                    display: 'flex', alignItems: 'center', gap: 0, padding: '8px 0',
                    borderRadius: 16
                  }}>
                    <div style={{ width: 190, paddingLeft: 16 }}>
                      <span style={{ fontSize: 16, fontWeight: 500, color: '#11181c' }}>{row.disease}</span>
                    </div>
                    <div style={{ width: 87, display: 'flex', justifyContent: 'center' }}>
                      <span style={{
                        padding: '4px 12px', borderRadius: 10, fontSize: 12,
                        background: 'rgba(70,139,88,0.1)', border: '0.8px solid rgba(70,139,88,0.1)',
                        color: '#2c5234'
                      }}>{row.type}</span>
                    </div>
                    <div style={{ width: 190, textAlign: 'center' }}>
                      <span style={{ fontSize: 16, fontWeight: 500, color: '#64748b' }}>{row.code}</span>
                    </div>
                    <div className="progress-shine" style={{
                      flex: 1, height: 18, background: '#f1f5f9', borderRadius: 9999,
                      position: 'relative', overflow: 'hidden',
                      boxShadow: 'inset 0px 2px 4px rgba(0,0,0,0.05)'
                    }}>
                      <div style={{
                        width: `${(row.progress / 8) * 100}%`, height: '100%', borderRadius: 9999,
                        background: 'linear-gradient(90deg, #81b28d 0%, #6d9a77 25%, #5a8362 50%, #4b7b53 75%, #2c5234 100%)',
                        display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 4
                      }}>
                        <div className="pulse-glow-strong" style={{ width: 10, height: 10, borderRadius: '50%', background: 'rgba(255,255,255,0.7)' }} />
                      </div>
                      {[...Array(8)].map((_, j) => (
                        <div key={j} style={{
                          position: 'absolute', left: `${(j / 8) * 100}%`, top: 0, width: 0,
                          height: '100%', borderRight: j < 7 ? '1.6px solid #fff' : 'none'
                        }} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* 药物重定位管线 */}
          <ScrollReveal delay={0.2}>
            <div className="gradient-border-top" style={{
              background: '#fff', border: '0.8px solid rgba(0,0,0,0.04)',
              boxShadow: '0px 4px 16px -4px rgba(0,0,0,0.02)', overflow: 'hidden'
            }}>
              <div style={{
                background: '#fff9f8', borderBottom: '0.8px solid rgba(0,0,0,0.03)',
                padding: '20px 40px', fontSize: 20, fontWeight: 500, color: '#d97746'
              }}>
                药物重定位管线
              </div>
              <div style={{ padding: '40px', position: 'relative' }}>
                <div className="data-scan-line" />
                {/* Column headers */}
                <div style={{
                  display: 'flex', alignItems: 'flex-start', gap: 0, marginBottom: 16,
                  borderBottom: '0.8px solid rgba(0,0,0,0.05)', paddingBottom: 12,
                  fontSize: 12, fontWeight: 500, color: '#64748b', letterSpacing: 0.7,
                }}>
                  <div style={{ width: 294 }}>药物领域</div>
                  <div style={{ width: 190, textAlign: 'center' }}>项目编号</div>
                  <div style={{ flex: 1, display: 'flex' }}>
                    {['数据驱动适应症发现','获得生物学证据','早期临床探索','知识产权布局','成果转化'].map(s => (
                      <div key={s} style={{ flex: 1, textAlign: 'center' }}>{s}</div>
                    ))}
                  </div>
                </div>

                {[
                  { drug: 'CDK4/6抑制剂', code: 'ZYNI001', progress: 5 },
                  { drug: '暂不披露', code: 'ZYNI002', progress: 4 },
                ].map((row, i) => (
                  <div key={i} className="pipeline-row pipeline-row-enhanced" style={{
                    display: 'flex', alignItems: 'center', gap: 0, padding: '8px 0',
                    borderRadius: 16
                  }}>
                    <div style={{ width: 294, paddingLeft: 16 }}>
                      <span style={{ fontSize: 16, fontWeight: 500, color: '#11181c' }}>{row.drug}</span>
                    </div>
                    <div style={{ width: 190, textAlign: 'center' }}>
                      <span style={{ fontSize: 16, fontWeight: 500, color: '#64748b' }}>{row.code}</span>
                    </div>
                    <div className="progress-shine" style={{
                      flex: 1, height: 18, background: '#f1f5f9', borderRadius: 9999,
                      position: 'relative', overflow: 'hidden',
                      boxShadow: 'inset 0px 2px 4px rgba(0,0,0,0.05)'
                    }}>
                      <div style={{
                        width: `${(row.progress / 5) * 100}%`, height: '100%', borderRadius: 9999,
                        background: 'linear-gradient(90deg, #e8a382 0%, #e39a74 14%, #de9166 29%, #d98858 43%, #d47f4a 57%, #cf763c 71%, #ca6d2e 86%, #d97746 100%)',
                        display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 4
                      }}>
                        <div className="pulse-glow-strong" style={{ width: 10, height: 10, borderRadius: '50%', background: 'rgba(255,255,255,0.7)' }} />
                      </div>
                      {[...Array(5)].map((_, j) => (
                        <div key={j} style={{
                          position: 'absolute', left: `${(j / 5) * 100}%`, top: 0, width: 0,
                          height: '100%', borderRight: j < 4 ? '1.6px solid #fff' : 'none'
                        }} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>




    </div>
  );
}
