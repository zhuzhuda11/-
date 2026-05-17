export default function Careers() {
  const departments = [
    {
      name: '研发类 · 生物医学方向',
      color: '#f29b7d',
      jobs: [
        { title: 'Senior Scientist, Biology', sub: '资深生物学家', location: '北京', type: '全职', level: '资深' },
        { title: 'Scientist, Pharmacology', sub: '药理学家', location: '北京', type: '全职', level: '高级' },
      ]
    },
    {
      name: '研发类 · 算法方向',
      color: '#6ebeef',
      jobs: [
        { title: 'Senior ML Engineer', sub: '资深机器学习工程师', location: '北京', type: '全职', level: '资深' },
        { title: 'Bioinformatics Scientist', sub: '生物信息学科学家', location: '北京', type: '全职', level: '高级' },
      ]
    },
    {
      name: '支撑平台',
      color: '#a88d3c',
      jobs: [
        { title: 'BD Manager', sub: '商务拓展经理', location: '北京', type: '全职', level: '管理' },
        { title: 'Project Manager', sub: '项目经理', location: '北京', type: '全职', level: '管理' },
      ]
    },
  ];

  return (
    <div>
      <section className="section" style={{ paddingTop: 160, background: '#f8f9fb' }}>
        <div className="section-container">
          <h2 className="section-heading" style={{ textAlign: 'center' }}>Careers 招贤纳士</h2>
          <div className="section-divider" style={{ margin: '0 auto 40px' }} />
          <p style={{ textAlign: 'center', color: '#666', maxWidth: 768, margin: '0 auto 12px', fontSize: 16, lineHeight: 1.6 }}>
            哲源科技是一个交叉属性浓郁的团队。在这里，计算科学与生物医学，科学家与工程师在"非凡"碰撞。他们专注、敏锐、高效，具备顽强的执行能力。
          </p>
          <p style={{ textAlign: 'center', color: '#666', maxWidth: 768, margin: '0 auto 48px', fontSize: 16, lineHeight: 1.6 }}>
            您将与跨学科人才合作，解决行业最紧迫的问题。在此过程中，您将与我们携手实现全新疾病机理的发现、全新药物与疾病诊断方法的研发，为需要它们的患者带来获益。
          </p>

          <div className="career-depts">
            {departments.map((dept) => (
              <div className="career-dept" key={dept.name}>
                <h3 className="career-dept-title">
                  <span className="career-dept-dot" style={{ background: dept.color }} />
                  {dept.name}
                </h3>
                <div className="career-jobs">
                  {dept.jobs.map((job, j) => (
                    <div className="career-job" key={j}>
                      <div className="career-job-title">{job.title}</div>
                      <div className="career-job-sub">{job.sub}</div>
                      <div className="career-job-meta">
                        <span className="career-job-tag">{job.location}</span>
                        <span className="career-job-tag">{job.type}</span>
                        <span className="career-job-tag">{job.level}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
