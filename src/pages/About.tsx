export default function About() {
  return (
    <div>
      <section className="section" style={{ paddingTop: 160, background: '#fff' }}>
        <div className="section-container" style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 80, alignItems: 'center' }}>
          <div style={{ textAlign: 'center' }}>
            <img src="/skin/images/slogo.png" alt="Phil Rivers" style={{ width: 200, margin: '0 auto' }} />
          </div>
          <div>
            <h2 className="section-heading">关于我们</h2>
            <div className="section-divider" />
            <p style={{ fontSize: 16, color: '#666', lineHeight: 1.8, marginBottom: 16 }}>
              北京哲源科技有限责任公司(Phil Rivers Technology)是一家以人工智能驱动的生物医药研发企业。公司致力于构建人体生命活动的数字孪生，通过计算模拟、虚拟临床试验等前沿技术，革新传统药物发现模式。
            </p>
            <p style={{ fontSize: 16, color: '#666', lineHeight: 1.8, marginBottom: 16 }}>
              哲源科技拥有全球领先的计算生物学平台和深厚的自主知识产权积累，在多个疾病领域布局了丰富的创新药物管线。
            </p>
            <p style={{ fontSize: 16, color: '#666', lineHeight: 1.8 }}>
              公司团队汇聚了计算科学、系统生物学、基因组学、药理学等多学科顶尖人才，以"让天下没有难做的药"为使命，推动计算医学从实验室走向临床应用。
            </p>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: '#fff' }}>
        <div className="section-container">
          <h2 className="section-heading" style={{ textAlign: 'center' }}>History 发展历程</h2>
          <div className="section-divider" style={{ margin: '0 auto 60px' }} />
          <div className="timeline">
            <div className="timeline-line" />
            {[
              { date: '2018.06', title: '公司成立', desc: '哲源科技在北京正式成立，立志通过计算平台改变药物发现范式。' },
              { date: '2019-2020', title: '底层技术平台建立', desc: '完成核心数字孪生平台搭建，初步实现百亿级多模态数据与生物网络融合。' },
              { date: '2021', title: 'AI驱动的靶点发现突破', desc: '多项关键靶点预测在湿实验室获得阳性验证结果，证明了计算平台的极高命中率。' },
              { date: '2022', title: '全流程计算能力打通', desc: '完善了从小分子生成到临床转化评估的完整闭环，实现多个 First-in-class 管线推进。' },
              { date: '2023', title: '进入临床阶段', desc: '多款候选药物(包括PR00012)正式进入临床开发，完成首例受试者给药，取得重大进展。' },
            ].map((item, i) => (
              <div className="timeline-item" key={i}>
                <div className="timeline-content" style={{ width: 448, padding: '0 40px', textAlign: i % 2 === 0 ? 'right' : 'left' }}>
                  <div className="timeline-date">{item.date}</div>
                  <h3 className="timeline-title">{item.title}</h3>
                  <p className="timeline-desc">{item.desc}</p>
                </div>
                <div className="timeline-dot" />
                <div style={{ width: 448, padding: '0 40px' }} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
