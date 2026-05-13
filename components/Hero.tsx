export default function Hero() {
  return (
    <section id="home" className="hero hero--full">
      <div className="hero-glow" />
      <div className="hero-left">
        <div className="hero-eyebrow reveal">
          <span className="pin" /> Karachi, Pakistan · UTC+5
        </div>
        <h1 className="hero-name">
          <span className="line-1 reveal delay-1">ALI</span>
          <span className="line-2 reveal delay-2">
            ASGHAR<span className="accent-dot">●</span>
          </span>
        </h1>
        <div className="hero-sub reveal delay-3">
          <span className="sub-num">— 001</span>
          <p className="sub-text">
            Tech-Adaptive Software Engineer specializing in{" "}
            <em>.NET Core</em> and <em>Spring Boot</em> — building enterprise
            systems, scalable architectures, and full-stack SaaS products.
          </p>
        </div>
      </div>
      <div className="hero-meta reveal delay-4">
        <span>
          ● <b>Available</b> Jun 2026
        </span>
        <span>+92 345 6173681</span>
        <span>asghar.me</span>
      </div>
      <div className="hero-scroll">
        <span className="label">Scroll</span>
        <span className="line" />
        <span className="label">001 / 07</span>
      </div>
    </section>
  );
}
