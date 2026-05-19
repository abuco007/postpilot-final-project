function About() {
  return (
    <main className="page">
      <section className="page-heading about-heading">
        <div>
          <p className="eyebrow">Rreth projektit</p>
          <h1>PostPilot - Planifikues i Përmbajtjes për Rrjete Sociale</h1>
        </div>
        <p>
          Një projekt final i pastër me React Vite që demonstron komponentë, gjendje,
          rrugëzim, LocalStorage, formularë, CRUD dhe një integrim të vogël API.
        </p>
      </section>

      <section className="about-grid">
        <div className="panel about-summary">
          <h2>Çfarë bën aplikacioni</h2>
          <p>
            Përdoruesit mund të krijojnë postime të planifikuara, t’i listojnë,
            t’i editojnë, t’i fshijnë, t’i filtrojnë dhe t’i ruajnë të dhënat
            lokalisht në shfletues.
          </p>
        </div>

        <div className="panel">
          <h2>Konceptet React të përdorura</h2>
          <ul className="feature-list">
            <li>Komponentë React për seksione të ripërdorshme të ndërfaqes</li>
            <li>useState për formularin, filtrat dhe gjendjen e editimit</li>
            <li>useEffect për LocalStorage dhe ngarkimin nga API</li>
            <li>React Router për navigimin mes faqeve</li>
            <li>Fetch API për frymëzim për përshkrim</li>
          </ul>
        </div>

        <div className="panel">
          <h2>Të dhënat që ruhen për çdo postim</h2>
          <ul className="feature-list">
            <li>Titulli dhe përshkrimi</li>
            <li>Platforma dhe lloji i përmbajtjes</li>
            <li>Data dhe ora e publikimit</li>
            <li>Statusi i procesit</li>
          </ul>
        </div>
      </section>

      <section className="panel about-showcase">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Kontrolli i projektit final</p>
            <h2>Kërkesat e mbuluara</h2>
          </div>
        </div>
        <div className="requirement-grid">
          <span>5+ komponentë</span>
          <span>useState</span>
          <span>useEffect</span>
          <span>Formular inputi</span>
          <span>Listim të dhënash</span>
          <span>CRUD</span>
          <span>React Router</span>
          <span>LocalStorage</span>
          <span>Marrje nga API</span>
          <span>README</span>
        </div>
      </section>

      <section className="tech-grid" aria-label="Teknologjitë e përdorura">
        <div className="tech-card">
          <p className="eyebrow">Ndërfaqja</p>
          <h3>React + Vite</h3>
          <p>Komponentë të ripërdorshëm dhe zhvillim i shpejtë lokal.</p>
        </div>
        <div className="tech-card">
          <p className="eyebrow">Të dhënat</p>
          <h3>LocalStorage</h3>
          <p>Postimet e ruajtura mbeten të disponueshme pas rifreskimit.</p>
        </div>
        <div className="tech-card">
          <p className="eyebrow">Integrimi</p>
          <h3>DummyJSON API</h3>
          <p>Frymëzimi për përshkrim ngarkohet nga një endpoint publik API.</p>
        </div>
      </section>
    </main>
  )
}

export default About
