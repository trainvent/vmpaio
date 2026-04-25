export default function Home() {
  return (
    <main className="page">
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="https://vmpaio.com" aria-label="VMP AIO home">
          VMP AIO
        </a>
        <a className="navLink" href="https://trainvent.com/">
          Store
        </a>
      </nav>

      <section className="hero" aria-labelledby="hero-title">
        <div className="copy">
          <p className="eyebrow">Protein powder</p>
          <h1 id="hero-title">VMP AIO</h1>
          <p className="intro">
            A clean, straightforward protein powder made for the everyday stack.
          </p>
          <a className="button" href="https://trainvent.com/">
            Buy at Trainvent
          </a>
        </div>

        <div className="product" aria-label="VMP AIO protein powder package">
          <div className="tub">
            <div className="lid" />
            <div className="label">
              <span>VMP</span>
              <strong>AIO</strong>
              <small>protein powder</small>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
