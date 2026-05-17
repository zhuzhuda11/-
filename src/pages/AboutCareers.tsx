import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import ScrollReveal from '../components/effects/ScrollReveal';
import ParticlesBackground from '../components/effects/ParticlesBackground';

const spring = { type: 'spring' as const, stiffness: 100, damping: 20, mass: 0.4 };

const joinUsChars = ['加', '入', '我', '们', '吧'];

function CareersSection() {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [revealText, setRevealText] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sentinelRef,
    offset: ['start 88%', 'start 12%'],
  });

  const barWidth = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const dotOpacity = useTransform(scrollYProgress, [0.75, 1], [0, 1]);
  const dotScale = useTransform(scrollYProgress, [0.75, 1], [0, 1]);
  const glowIntensity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (v >= 0.98 && !revealText) setRevealText(true);
  });

  const deptData = [
    {
      dotColor: '#f29b7d', label: '生物医学', title: '研发类 · 生物医学方向',
      desc: '探索疾病机理，驱动新药研发',
      jobs: [
        { title: '高级科学家/副总监', sub: '生物学/生物技术', location: '深圳', type: '全职', level: '高级' },
        { title: '高级临床项目经理/临床项目经理', sub: '', location: '深圳', type: '全职', level: '高级' },
        { title: '项目经理', sub: '', location: '深圳', type: '全职', level: '' },
      ],
    },
    {
      dotColor: '#6ebeef', label: '算法', title: '研发类 · 算法方向',
      desc: 'AI 驱动计算医学前沿',
      jobs: [
        { title: '数据科学家', sub: '', location: '北京/深圳', type: '全职', level: '高级' },
      ],
    },
    {
      dotColor: '#a88d3c', label: '平台', title: '支撑平台',
      desc: '为创新保驾护航',
      jobs: [
        { title: '知识产权高级经理', sub: '', location: '北京/深圳', type: '全职', level: '高级' },
      ],
    },
  ];

  return (
    <section style={{ background: '#f8f9fb', padding: '80px 0 140px', position: 'relative', overflow: 'hidden' }}>
      {/* Ambient glow orbs — intensify with scroll progress */}
      <motion.div style={{
        position: 'absolute', width: 500, height: 500, borderRadius: '50%',
        background: 'rgba(70,139,88,0.06)', filter: 'blur(120px)',
        right: -100, bottom: '5%', pointerEvents: 'none',
        opacity: glowIntensity,
      }} />
      <motion.div style={{
        position: 'absolute', width: 350, height: 350, borderRadius: '50%',
        background: 'rgba(110,190,239,0.05)', filter: 'blur(100px)',
        left: -60, top: '5%', pointerEvents: 'none',
        opacity: glowIntensity,
      }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 48px', position: 'relative', zIndex: 1 }}>
        {/* Sentinel: scroll target — bars + heading */}
        <div ref={sentinelRef}>
          {/* Dual progress bar */}
          <div style={{
            height: 6, display: 'flex', justifyContent: 'center', gap: 6,
            maxWidth: 520, margin: '0 auto 48px',
          }}>
            <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
              <motion.div style={{
                width: barWidth, height: '100%', minWidth: 0,
                background: 'linear-gradient(90deg, rgba(70,139,88,0.15), #468b58)',
                borderRadius: '3px 0 0 3px',
                boxShadow: '0 0 12px rgba(70,139,88,0.3)',
              }} />
            </div>
            {/* Center dot with glow ring */}
            <div style={{ position: 'relative', width: 12, height: 12, marginTop: -3, flexShrink: 0 }}>
              <motion.div style={{
                position: 'absolute', inset: -6,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(70,139,88,0.5) 0%, transparent 70%)',
                opacity: dotOpacity, scale: dotScale,
              }} />
              <motion.div style={{
                width: 12, height: 12, borderRadius: '50%',
                background: '#2c5234',
                position: 'relative', zIndex: 1,
                opacity: dotOpacity, scale: dotScale,
                boxShadow: '0 0 16px rgba(44,82,52,0.6)',
              }} />
            </div>
            <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-start' }}>
              <motion.div style={{
                width: barWidth, height: '100%', minWidth: 0,
                background: 'linear-gradient(90deg, #468b58, rgba(70,139,88,0.15))',
                borderRadius: '0 3px 2px 0',
                boxShadow: '0 0 12px rgba(70,139,88,0.3)',
              }} />
            </div>
          </div>

          {/* Animated heading */}
          <div style={{ textAlign: 'center', marginBottom: 12 }}>
            <h2 style={{
              fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
              fontSize: 48, fontWeight: 200, lineHeight: 1.1, letterSpacing: 6,
              color: '#11181c', margin: 0,
              display: 'flex', justifyContent: 'center', gap: 0,
            }}>
              {joinUsChars.map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 32, scale: 0.4, filter: 'blur(8px)', rotateX: -40 }}
                  animate={revealText ? { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', rotateX: 0 } : {}}
                  transition={{
                    type: 'spring', stiffness: 140, damping: 12, mass: 0.5,
                    delay: i * 0.1,
                  }}
                  style={{
                    display: 'inline-block',
                    textShadow: revealText ? '0 0 40px rgba(70,139,88,0.25)' : 'none',
                    transition: 'text-shadow 0.6s ease',
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </h2>
          </div>

          <motion.div
            initial={{ width: 0 }}
            animate={revealText ? { width: 56 } : { width: 0 }}
            transition={{ ...spring, delay: 0.6, stiffness: 80, damping: 18 }}
            style={{
              height: 2, margin: '0 auto 32px',
              background: 'linear-gradient(90deg, transparent, rgba(70,139,88,0.6), rgba(70,139,88,0.6), transparent)',
            }}
          />

        </div>

        {/* Job listings — redesigned */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28,
        }}>
          {deptData.map((dept, i) => (
            <ScrollReveal key={i} delay={i * 0.12}>
              <div
                className="job-dept-card"
                style={{
                  background: '#fff',
                  border: '0.8px solid rgba(0,0,0,0.05)',
                  boxShadow: '0px 1px 8px rgba(0,0,0,0.02)',
                  padding: '28px 24px',
                  height: '100%',
                  transition: 'all 0.45s cubic-bezier(0.22, 0.61, 0.36, 1)',
                  cursor: 'default',
                  position: 'relative',
                  overflow: 'hidden',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0px 10px 28px rgba(0,0,0,0.05)';
                  e.currentTarget.style.borderColor = 'rgba(70,139,88,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0px 1px 8px rgba(0,0,0,0.02)';
                  e.currentTarget.style.borderColor = 'rgba(0,0,0,0.05)';
                }}
              >
                {/* Top accent line */}
                <div style={{
                  position: 'absolute', top: 0, left: 0, right: 0, height: 3,
                  background: dept.dotColor,
                  borderTopLeftRadius: 20, borderTopRightRadius: 20,
                  opacity: 0.7,
                }} />

                {/* Department header */}
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  marginBottom: 12, paddingTop: 4,
                }}>
                  <span style={{
                    width: 12, height: 12, borderRadius: '50%',
                    display: 'inline-block', flexShrink: 0,
                    background: dept.dotColor,
                    boxShadow: `0 0 10px ${dept.dotColor}80`,
                  }} />
                  <span style={{
                    fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
                    fontSize: 17, fontWeight: 600, color: '#11181c',
                  }}>
                    {dept.title}
                  </span>
                </div>
                <p style={{
                  fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
                  fontSize: 13, fontWeight: 300, color: '#94a3b8',
                  margin: '0 0 20px 24px', lineHeight: 1.5,
                }}>
                  {dept.desc}
                </p>

                {/* Job items */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {dept.jobs.map((job, j) => (
                    <div
                      key={j}
                      className="job-item"
                      style={{
                        padding: '14px 16px',
                        background: '#fafbfc',
                        border: '0.8px solid rgba(0,0,0,0.04)',
                        transition: 'all 0.35s cubic-bezier(0.22, 0.61, 0.36, 1)',
                        cursor: 'pointer',
                        position: 'relative',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = '#f0f6f1';
                        e.currentTarget.style.borderColor = 'rgba(70,139,88,0.2)';
                        e.currentTarget.style.transform = 'translateX(4px)';
                        e.currentTarget.style.boxShadow = '0 4px 16px rgba(70,139,88,0.06)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = '#fafbfc';
                        e.currentTarget.style.borderColor = 'rgba(0,0,0,0.04)';
                        e.currentTarget.style.transform = 'translateX(0)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      {/* Left dot accent */}
                      <div style={{
                        position: 'absolute', left: 0, top: '20%', height: '60%',
                        width: 3, borderRadius: '0 2px 2px 0',
                        background: dept.dotColor, opacity: 0,
                        transition: 'opacity 0.35s ease',
                      }}
                        className="job-item-accent"
                      />
                      <div style={{
                        fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
                        fontSize: 14, fontWeight: 600, color: '#1a1f24',
                        marginBottom: job.sub ? 4 : 8,
                      }}>
                        {job.title}
                      </div>
                      {job.sub && (
                        <div style={{
                          fontSize: 12, fontWeight: 400, color: '#8896a4',
                          marginBottom: 8,
                        }}>
                          {job.sub}
                        </div>
                      )}
                      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        {[
                          { text: job.location },
                          { text: job.type },
                          ...(job.level ? [{ text: job.level }] : []),
                        ].map((tag, ti) => (
                          <span key={ti} style={{
                            padding: '4px 10px', borderRadius: 6,
                            fontSize: 11, fontWeight: 500,
                            color: '#5a6872',
                            background: '#f1f4f6',
                            border: '0.6px solid rgba(0,0,0,0.05)',
                          }}>
                            {tag.text}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Contact CTA — bottom left */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={revealText ? { opacity: 1, y: 0 } : {}}
          transition={{ ...spring, delay: 1.0, stiffness: 70, damping: 22 }}
          style={{
            marginTop: 48,
            fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
            fontSize: 14, fontWeight: 300, color: '#94a3b8',
          }}
        >
          加入我们请联系{' '}
          <a
            href="mailto:support@philrivers.com"
            style={{
              color: '#468b58', fontWeight: 500, textDecoration: 'none',
              transition: 'color 0.35s ease, letter-spacing 0.35s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#2c5234';
              e.currentTarget.style.letterSpacing = '0.04em';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#468b58';
              e.currentTarget.style.letterSpacing = 'normal';
            }}
          >
            support@philrivers.com
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default function AboutCareers() {
  return (
    <div style={{ background: '#fff' }}>
      {/* ===== ABOUT 关于哲源科技 SECTION ===== */}
      <section style={{ background: '#fff', position: 'relative', overflow: 'hidden', padding: '160px 0 80px' }}>
        <ParticlesBackground />
        <div style={{ position: 'absolute', width: 500, height: 500, borderRadius: '50%', background: 'rgba(228,238,246,0.3)', filter: 'blur(120px)', right: -100, top: '10%', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', width: 400, height: 400, borderRadius: '50%', background: 'rgba(70,139,88,0.04)', filter: 'blur(100px)', left: -80, bottom: '5%', pointerEvents: 'none' }} />

        <div style={{ maxWidth: 960, margin: '0 auto', padding: '0 48px', position: 'relative', zIndex: 1 }}>
          <ScrollReveal>
            <div style={{ textAlign: 'center', marginBottom: 64 }}>
              <div style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 12, fontWeight: 600, color: '#94a3b8',
                letterSpacing: 6, textTransform: 'uppercase', marginBottom: 20,
              }}>
                ABOUT
              </div>
              <h2 style={{
                fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
                fontSize: 52, fontWeight: 300, lineHeight: 1.15, letterSpacing: -1.3,
                color: '#11181c', marginBottom: 12,
              }}>
                哲源科技
              </h2>
              <div style={{
                fontFamily: "'Georgia', 'Times New Roman', serif",
                fontSize: 24, fontWeight: 400, fontStyle: 'italic',
                color: '#2c5234', letterSpacing: 1.2,
              }}>
                PHILRIVERS
              </div>
            </div>
          </ScrollReveal>

          {/* ===== Section 1: 技术平台 ===== */}
          <ScrollReveal delay={0.1}>
            <div style={{
              fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
              fontSize: 13, fontWeight: 600, color: '#468b58',
              letterSpacing: 4, textTransform: 'uppercase', marginBottom: 32,
            }}>
              技术平台
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <div style={{ display: 'flex', gap: 32, marginBottom: 40 }}>
              <div style={{
                width: 3, flexShrink: 0, borderRadius: 9999,
                background: 'linear-gradient(180deg, #468b58 0%, rgba(70,139,88,0.05) 100%)',
              }} />
              <div>
                <p style={{
                  fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
                  fontSize: 19, fontWeight: 300, color: '#334155',
                  lineHeight: 1.85, margin: 0,
                }}>
                  哲源科技是一家以<span style={{ fontWeight: 500, color: '#11181c' }}>数字生命技术赋能医药创新</span>的平台型公司。公司拥有领先的<span style={{ fontWeight: 500, color: '#11181c' }}>生命功能的数字孪生技术</span>，实现系统性递呈肿瘤新靶点，精准评估优势适应症，精准预测响应患者。
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div style={{ display: 'flex', gap: 32, marginBottom: 40 }}>
              <div style={{
                width: 3, flexShrink: 0, borderRadius: 9999,
                background: 'linear-gradient(180deg, #4b7b9e 0%, rgba(75,123,158,0.05) 100%)',
              }} />
              <div>
                <p style={{
                  fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
                  fontSize: 19, fontWeight: 300, color: '#334155',
                  lineHeight: 1.85, margin: 0,
                }}>
                  公司已经拥有新靶点、新适应症、药物伴随诊断等多项高价值IP。哲源致力于构建<span style={{ fontWeight: 500, color: '#11181c' }}>"药物数字试验场"</span>，突破生化技术的瓶颈，提升药物研发效能、临床试验成功率、临床治疗有效率，为医药研发引入新范式，为人类健康保驾护航。
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.25}>
            <div style={{ display: 'flex', gap: 32 }}>
              <div style={{
                width: 3, flexShrink: 0, borderRadius: 9999,
                background: 'linear-gradient(180deg, #d6a84a 0%, rgba(214,168,74,0.05) 100%)',
              }} />
              <div>
                <p style={{
                  fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
                  fontSize: 19, fontWeight: 300, color: '#334155',
                  lineHeight: 1.85, margin: 0,
                }}>
                  哲源科技组建了<span style={{ fontWeight: 500, color: '#11181c' }}>图灵-达尔文实验室</span>，首倡<span style={{ fontWeight: 500, color: '#11181c' }}>"计算医学"</span>，以系统论为指导思想，以密集数据驱动为科研范式，以人工智能为方法，以高性能计算为支撑，承担生物医学与计算科学相交叉融合的技术攻关工作。
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* ===== Visual break: Stats row ===== */}
          <ScrollReveal>
            <div style={{
              display: 'flex', justifyContent: 'center', gap: 80,
              margin: '72px 0', padding: '48px 0',
              borderTop: '0.8px solid rgba(0,0,0,0.06)',
              borderBottom: '0.8px solid rgba(0,0,0,0.06)',
            }}>
              {[
                { value: '交叉学科', label: '计算 × 生物医学融合', color: '#468b58' },
                { value: '数字孪生', label: '生命功能建模与仿真', color: '#4b7b9e' },
                { value: '计算医学', label: 'AI 驱动新范式', color: '#d6a84a' },
              ].map((stat, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div style={{
                    fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
                    fontSize: 28, fontWeight: 600, color: stat.color,
                    letterSpacing: 2, marginBottom: 8,
                  }}>
                    {stat.value}
                  </div>
                  <div style={{
                    fontSize: 13, fontWeight: 400, color: '#8896a4',
                    letterSpacing: 1,
                  }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* ===== Section 2: 团队文化 ===== */}
          <ScrollReveal delay={0.05}>
            <div style={{
              fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
              fontSize: 13, fontWeight: 600, color: '#f29b7d',
              letterSpacing: 4, textTransform: 'uppercase', marginBottom: 32,
            }}>
              团队文化
            </div>
          </ScrollReveal>

          {/* Featured quote-style paragraph */}
          <ScrollReveal delay={0.1}>
            <div style={{
              background: 'linear-gradient(135deg, rgba(242,155,125,0.04) 0%, rgba(242,155,125,0.01) 100%)',
              padding: '40px 44px', marginBottom: 40,
              borderLeft: '3px solid rgba(242,155,125,0.25)',
              position: 'relative',
            }}>
              <div style={{
                position: 'absolute', top: 16, left: 20,
                fontFamily: "'Georgia', 'Times New Roman', serif",
                fontSize: 64, color: 'rgba(242,155,125,0.12)', lineHeight: 1,
                pointerEvents: 'none',
              }}>
                &ldquo;
              </div>
              <p style={{
                fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
                fontSize: 20, fontWeight: 300, color: '#334155',
                lineHeight: 1.9, margin: 0,
                position: 'relative', zIndex: 1,
              }}>
                哲源科技是一个交叉属性浓郁的团队。在这里，计算科学与生物医学，科学家与工程师在"非凡"碰撞。他们专注、敏锐、高效，具备顽强的执行能力。
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <div style={{ display: 'flex', gap: 32 }}>
              <div style={{
                width: 3, flexShrink: 0, borderRadius: 9999,
                background: 'linear-gradient(180deg, #6ebeef 0%, rgba(110,190,239,0.05) 100%)',
              }} />
              <div>
                <p style={{
                  fontFamily: "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
                  fontSize: 19, fontWeight: 300, color: '#334155',
                  lineHeight: 1.85, margin: 0,
                }}>
                  您将与跨学科人才合作，解决行业最紧迫的问题。在此过程中，您将与我们携手实现全新疾病机理的发现、全新药物与疾病诊断方法的研发，为需要它们的患者带来获益。
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== 加入我们吧 SECTION ===== */}
      <CareersSection />
    </div>
  );
}
