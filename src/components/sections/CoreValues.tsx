import { useEffect, useRef } from 'react';

export default function CoreValues() {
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

    const cards = cardsRef.current?.querySelectorAll('.core-value-card');
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="core-values" id="core-values">
      <div className="container">
        <div className="section-header" ref={sectionRef}>
          <h2 className="section-title">核心价值</h2>
          <p className="section-subtitle">
            我们致力于通过AI技术重新定义药物研发的未来
          </p>
        </div>

        <div ref={cardsRef}>
          {/* Card 1: Digital Platform */}
          <div className="core-value-card">
            <div className="core-value-content">
              <h4>数字模拟平台</h4>
              <h3>挖掘药物作用机制（MOAs）</h3>
              <p>
                建立反映人类疾病病因学、病理学的数字模型，以及药物药理学和作用机制。
                通过高精度的计算模拟，预测药物与靶点的相互作用，加速药物发现过程。
              </p>
            </div>
            <div className="core-value-image">
              <img src="/skin/images/indeximg1.png" alt="Digital Simulation Platform" />
            </div>
          </div>

          {/* Card 2: Innovation - reversed */}
          <div className="core-value-card reverse">
            <div className="core-value-content">
              <h4>系统性创新</h4>
              <h3>递送新靶点和新MOAs</h3>
              <p>
                Boosting new drug pipelines for unmet clinical needs.
                为未满足的临床需求推动新药管线，发现全新的药物作用靶点，
                开发具有突破性的治疗方案。
              </p>
            </div>
            <div className="core-value-image">
              <img src="/skin/images/indeximg2.png" alt="Novel Targets" />
            </div>
          </div>

          {/* Card 3: Virtual Clinical Trials */}
          <div className="core-value-card">
            <div className="core-value-content">
              <h4>虚拟临床试验</h4>
              <h3>精准医疗新范式</h3>
              <p>
                • 准确评估药物靶点<br />
                • 精确模拟药物疗效<br />
                • 精准定位适应症<br />
                • 准确预测疗效响应者
              </p>
            </div>
            <div className="core-value-image">
              <img src="/skin/images/indeximg3.png" alt="Virtual Clinical Trials" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}