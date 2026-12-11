// Miniaturas ilustrativas de cada projeto, feitas só com HTML e CSS
export default function ProjectMockup({ slug }) {
  if (slug === 'convite-zamp') {
    return (
      <div className="mockup-container mockup-convite">
        <div className="mockup-topbar">
          <div className="mockup-dots">
            <span className="dot" />
            <span className="dot" />
            <span className="dot" />
          </div>
          <span className="mockup-title">convite.py → convite-zamp.vercel.app</span>
          <span className="mockup-status-tag">
            <span className="pulse-circle cyan" /> ASCII ART
          </span>
        </div>

        <div className="mockup-body convite-body">
          <pre className="convite-ascii" aria-hidden="true">{`  .  *   .    +
    .-"""-.     .
   / .===. \\  *
   \\/ 6 6 \\/     .
   ( \\___/ )  +
 ___ooo___ooo___`}</pre>
          <div className="convite-info">
            <span className="convite-kicker">OLÁ, ZAMPERS!</span>
            <span className="convite-heading">Conexões que impulsionam</span>
            <span className="convite-cta">[ INICIAR CONEXÃO ]</span>
          </div>
        </div>
      </div>
    );
  }

  if (slug === 'vm-intelligence') {
    return (
      <div className="mockup-container mockup-dashboard">
        <div className="mockup-topbar">
          <div className="mockup-dots">
            <span className="dot dot-red" />
            <span className="dot dot-yellow" />
            <span className="dot dot-green" />
          </div>
          <span className="mockup-title">vm-intelligence // sync</span>
          <span className="mockup-status-tag">
            <span className="pulse-circle green" /> GITHUB ACTIONS
          </span>
        </div>

        <div className="mockup-body">
          <div className="mockup-kpis">
            <div className="mockup-kpi">
              <span className="kpi-label">ÁREAS</span>
              <span className="kpi-val">6 painéis</span>
              <span className="kpi-trend">FINANÇAS · METAS</span>
            </div>
            <div className="mockup-kpi">
              <span className="kpi-label">FONTE DE DADOS</span>
              <span className="kpi-val">Sheets</span>
              <span className="kpi-trend neutral">SÓ AGREGADOS</span>
            </div>
          </div>

          <div className="mockup-chart-bars">
            <div className="bar" style={{ height: '40%' }} />
            <div className="bar" style={{ height: '65%' }} />
            <div className="bar" style={{ height: '50%' }} />
            <div className="bar active" style={{ height: '85%' }} />
            <div className="bar" style={{ height: '70%' }} />
            <div className="bar" style={{ height: '95%' }} />
          </div>
        </div>
      </div>
    );
  }

  if (slug === 'odontologia') {
    return (
      <div className="mockup-container mockup-healthcare">
        <div className="mockup-topbar">
          <div className="mockup-dots">
            <span className="dot" />
            <span className="dot" />
            <span className="dot" />
          </div>
          <span className="mockup-title">ODONTOLOGIA // SITE INSTITUCIONAL</span>
          <span className="mockup-status-tag">
            <span className="pulse-circle cyan" /> RESPONSIVO
          </span>
        </div>

        <div className="mockup-body dental-body">
          <div className="dental-wireframe-badge">
            <svg viewBox="0 0 100 100" className="dental-mesh-svg">
              <circle cx="50" cy="50" r="38" stroke="rgba(0,240,255,0.4)" strokeWidth="1.5" fill="none" strokeDasharray="4 3" />
              <ellipse cx="50" cy="50" rx="38" ry="16" stroke="rgba(0,240,255,0.7)" strokeWidth="1.5" fill="none" />
              <ellipse cx="50" cy="50" rx="16" ry="38" stroke="rgba(255,60,80,0.6)" strokeWidth="1.5" fill="none" />
              <circle cx="50" cy="50" r="5" fill="#00f0ff" />
            </svg>
          </div>
          <div className="dental-info">
            <span className="dental-stat">PRECISÃO E CUIDADO</span>
            <p>Tratamentos com filtros, galeria de casos e fundo animado.</p>
          </div>
        </div>
      </div>
    );
  }

  // Popeyes · conceito pessoal
  return (
    <div className="mockup-container mockup-street">
      <div className="mockup-topbar">
        <div className="mockup-dots">
          <span className="dot" />
          <span className="dot" />
          <span className="dot" />
        </div>
        <span className="mockup-title">CONCEITO EDITORIAL // WEBGL</span>
        <span className="mockup-status-tag">NÃO OFICIAL</span>
      </div>

      <div className="mockup-body street-body">
        <div className="street-sticker">CONCEITO PESSOAL · DIREÇÃO DE ARTE</div>
        <div className="street-brand">POPEYES</div>
        <div className="street-footer">
          <span>SCROLL CINEMATOGRÁFICO</span>
          <span className="order-pill">VER CONCEITO</span>
        </div>
      </div>
    </div>
  );
}
