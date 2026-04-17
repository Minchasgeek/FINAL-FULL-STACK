import { Link } from "react-router-dom";

function Home() {
  return (
  <main className="main-container page-section">
  <section className="hero-video-section">
    <video
    className="hero-video-bg"
    src="/home/runner-video.mp4"
    autoPlay
    muted
    loop
    playsInline
    />

    <div className="hero-video-overlay"></div>

    <div className="hero-video-content">
      <div className="hero-video-inner">
        <span className="hero-badge">Plataforma para runners</span>

        <h1>Encuentra tus zapatillas ideales para cada objetivo</h1>

        <p>
        Descubre modelos según distancia, terreno y tipo de uso. Consulta
        características, compara opciones y lee reseñas de otros corredores
        antes de elegir tu próxima zapatilla.
        </p>

        <div className="hero-video-actions">
        <Link to="/shoes" className="primary-btn">
          Explorar catálogo
        </Link>

        <Link to="/register" className="secondary-btn">
          Crear cuenta
        </Link>
        </div>
        </div>
      </div>
  </section>
      <section className="hero-grid" style={{ marginBottom: "40px" }}>
        <div className="card-surface hero-card">
          <span className="hero-badge">Plataforma para runners</span>

          <h1 className="section-title">
            Encuentra tus zapatillas ideales para cada objetivo
          </h1>

          <p
            className="section-text"
            style={{ maxWidth: "680px", marginBottom: "24px" }}
          >
            RunnerHub te ayuda a descubrir zapatillas según distancia, terreno,
            tipo de uso y marca. Consulta modelos, compara opciones y revisa
            opiniones de otros corredores antes de decidir.
          </p>

          <div
            style={{
              display: "flex",
              gap: "14px",
              flexWrap: "wrap",
            }}
          >
            <Link to="/shoes" className="primary-btn">
              Explorar catálogo
            </Link>

            <Link to="/register" className="secondary-btn">
              Crear cuenta
            </Link>
          </div>
        </div>

        <div
          className="card-surface hero-card"
          style={{
            background:
              "linear-gradient(135deg, rgba(29,78,216,0.12), rgba(34,197,94,0.12))",
          }}
        >
          <h2 style={{ marginBottom: "16px", fontSize: "1.5rem" }}>
            ¿Qué puedes hacer en RunnerHub?
          </h2>

          <div style={{ display: "grid", gap: "14px" }}>
            <div className="card-surface stat-box">
              <h3>Filtrar por disciplina</h3>
              <p>
                Encuentra modelos para 5K, 10K, media maratón, maratón o trail.
              </p>
            </div>

            <div className="card-surface stat-box">
              <h3>Comparar características</h3>
              <p>
                Consulta precio, peso, drop, terreno recomendado y tipo de uso.
              </p>
            </div>

            <div className="card-surface stat-box">
              <h3>Leer y publicar reseñas</h3>
              <p>
                Descubre opiniones reales de otros runners y comparte la tuya.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section style={{ marginBottom: "40px" }}>
        <h2 style={{ marginBottom: "20px", fontSize: "1.9rem" }}>
          Diseñado para diferentes perfiles de corredor
        </h2>

        <div className="info-grid">
          <article className="card-surface stat-box">
            <h3>Entrenamiento diario</h3>
            <p>
              Modelos cómodos y versátiles para acumular kilómetros con
              estabilidad y amortiguación.
            </p>
          </article>

          <article className="card-surface stat-box">
            <h3>Competición</h3>
            <p>
              Zapatillas pensadas para ritmos rápidos, pruebas exigentes y
              sensación más reactiva.
            </p>
          </article>

          <article className="card-surface stat-box">
            <h3>Trail y terreno mixto</h3>
            <p>
              Opciones con más agarre y protección para moverte fuera del
              asfalto sin dramas geológicos.
            </p>
          </article>
        </div>
      </section>

      <section>
  <h2 style={{ marginBottom: "20px", fontSize: "1.9rem" }}>
    Explora por disciplina
  </h2>

  <div className="category-grid">
    <article className="card-surface category-box">
      <img
        src="/maraton.jpg"
        alt="Corredor preparando una maratón en asfalto"
        className="category-card-image"
      />
      <h3>Maratón</h3>
      <p>
        Encuentra zapatillas preparadas para largas distancias, tiradas exigentes
        y ritmos sostenidos sobre asfalto.
      </p>
    </article>

    <article className="card-surface category-box">
      <img
        src="/half-maraton.jpg"
        alt="Corredor entrenando para media maratón"
        className="category-card-image"
      />
      <h3>Media maratón</h3>
      <p>
        Modelos equilibrados entre ligereza, confort y rendimiento para entrenar
        y competir con confianza.
      </p>
    </article>

    <article className="card-surface category-box">
      <img
        src="/trail.jpg"
        alt="Corredor haciendo trail en montaña"
        className="category-card-image"
      />
      <h3>Trail</h3>
      <p>
        Soluciones con más agarre, protección y estabilidad para superficies
        irregulares y terrenos de montaña.
      </p>
    </article>
  </div>
</section>
      <footer className="home-footer">
  <div className="home-footer-grid">
    <div>
      <h3 style={{ fontSize: "1.4rem" }}>RunnerHub</h3>
      <p>
        Plataforma pensada para ayudar a corredores a descubrir zapatillas según
        su disciplina, terreno y tipo de uso, con un enfoque claro en la
        consulta de catálogo y la experiencia de usuario.
      </p>
    </div>

    <div>
      <h4>Enlaces rápidos</h4>
      <ul>
        <li>
          <Link to="/">Inicio</Link>
        </li>
        <li>
          <Link to="/shoes">Catálogo</Link>
        </li>
        <li>
          <Link to="/register">Registro</Link>
        </li>
      </ul>
    </div>

    <div>
      <h4>Proyecto</h4>
      <p>
        Proyecto Full Stack desarrollado con React, Vite, Node.js, Express y
        MongoDB como entrega final de DAW.
      </p>
    </div>
  </div>

  <div className="home-footer-bottom">
    <p>© 2026 RunnerHub · Proyecto académico desarrollado por Pedro</p>
  </div>
</footer>
    </main>
  );
}

export default Home;