export default function Hero() {
  return (
    <>
      <div className="head_h"></div>
      <section className="hero">
        {/* Floating particles */}
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>

        <div className="container">
          <div className="hero-content">
            <h1>
              <span>AI驱动</span>的数字药物模拟平台
            </h1>
            <p>
              建立反映人类疾病病因学、病理学的数字模型，以及药物药理学和作用机制（MOAs）。
              <br />
              挖掘药物内在作用机制，系统性递送新靶点，虚拟临床试验加速药物研发。
            </p>
            <a href="#core-values" className="hero-cta">
              了解更多
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>

        <div className="hero-image">
          <img src="/static/upload/image/20240221/1708502888517389.jpg" alt="" />
        </div>
      </section>
    </>
  );
}