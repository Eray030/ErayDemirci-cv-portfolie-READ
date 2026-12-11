import './App.scss'

const skills = [
  { label: 'HTML & CSS', level: 'Frontend' },
  { label: 'JavaScript', level: 'Frontend' },
  { label: 'React', level: 'Framework' },
  { label: 'PHP', level: 'Backend' },
  { label: 'Laravel', level: 'Framework' },
  { label: 'MySQL', level: 'Database' },
  { label: 'Git & GitHub', level: 'Tools' },
  { label: 'Scrum', level: 'Werkwijze' },
]

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M4.5 10h11m-4.5-4.5 4.5 4.5-4.5 4.5" />
    </svg>
  )
}

function App() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Eray Demirci, naar boven">
          <span className="brand-mark">ED</span>
          <span>Eray Demirci</span>
        </a>
        <nav className="main-nav" aria-label="Hoofdnavigatie">
          <a href="#over-mij">Over mij</a>
          <a href="#projecten">Projecten</a>
          <a href="#ervaring">Ervaring</a>
        </nav>
        <button className="print-button" onClick={() => window.print()} type="button">
          <span aria-hidden="true">↓</span>
          Download / print cv
        </button>
      </header>

      <main id="home">
        <section className="hero page-width" id="over-mij">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> Op zoek naar een stageplek</p>
            <h1>Hoi, ik ben <span>Eray Demirci.</span></h1>
            <p className="hero-role">Software Developer in opleiding <span>·</span> MBO niveau 4</p>
            <p className="hero-intro">
              Ik maak graag websites die er goed uitzien én prettig werken. Ik ben leergierig,
              gemotiveerd en klaar om mijn skills in de praktijk verder te ontwikkelen.
            </p>
            <div className="hero-actions">
              <a className="primary-link" href="#projecten">Bekijk mijn werk <ArrowIcon /></a>
              <a className="text-link" href="mailto:eraydemirci_@outlook.com">Neem contact op</a>
            </div>
          </div>
          <div className="hero-card" aria-label="Profiel in het kort">
            <img className="avatar" src="/eray-demirci.png" alt="Portret van Eray Demirci" />
            <p className="card-kicker">IN HET KORT</p>
            <h2>Nieuwsgierig van nature.<br />Developer in wording.</h2>
            <div className="hero-card-rule" />
            <p className="card-location"><span aria-hidden="true">⌖</span> Utrecht, Nederland</p>
            <p className="card-availability">Beschikbaar voor een stage</p>
          </div>
          <span className="hero-decoration" aria-hidden="true">ED</span>
        </section>

        <section className="contact-strip page-width" aria-label="Contactgegevens">
          <a href="tel:+31616226075"><span className="contact-icon" aria-hidden="true">↗</span> 06 16226075</a>
          <a href="mailto:eraydemirci_@outlook.com"><span className="contact-icon" aria-hidden="true">@</span> eraydemirci_@outlook.com</a>
          <a href="https://github.com/Eray030" target="_blank" rel="noreferrer">
            <span className="contact-icon" aria-hidden="true">↗</span> github.com/Eray030
          </a>
          <a href="https://www.linkedin.com/in/eray-d-176b3844a/" target="_blank" rel="noreferrer">
            <span className="contact-icon" aria-hidden="true">in</span> LinkedIn profiel
          </a>
        </section>

        <div className="content-grid page-width">
          <div className="main-column">
            <section className="section-block projects-section" id="projecten">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">WAT IK HEB GEMAAKT</p>
                  <h2>Projecten<span className="heading-period">.</span></h2>
                </div>
                <span className="section-index">01 — 02</span>
              </div>

              <article className="project-card">
                <div className="project-topline">
                  <span className="project-type">WEBSITE · EIGEN PROJECT</span>
                  <span className="project-number">01</span>
                </div>
                <h3>Royal Cut</h3>
                <p className="project-description">
                  Een moderne website voor een kappersbedrijf. Bezoekers kunnen de diensten,
                  openingstijden en contactgegevens bekijken en direct bellen.
                </p>
                <p className="project-learning">
                  <strong>Wat ik heb geleerd:</strong> een bedrijfswebsite opbouwen en klantgerichte
                  informatie helder presenteren, met Laravel, React en MySQL.
                </p>
                <div className="project-tags">
                  <span>Laravel</span><span>React</span><span>MySQL</span>
                </div>
                <div className="project-links">
                  <a href="https://eray030.github.io/Royal-Cut" target="_blank" rel="noreferrer">
                    Live website <ArrowIcon />
                  </a>
                  <a href="https://github.com/Eray030/Royal-Cut" target="_blank" rel="noreferrer">
                    Bekijk code <ArrowIcon />
                  </a>
                </div>
              </article>

              <article className="project-card">
                <div className="project-topline">
                  <span className="project-type">WEBAPP · EIGEN PROJECT</span>
                  <span className="project-number">02</span>
                </div>
                <h3>StudyFlow</h3>
                <p className="project-description">
                  Een persoonlijk dashboard om huiswerk en deadlines op één plek te plannen.
                  Met een takenlijst, kalender en weekoverzicht houd ik mijn schoolwerk en voortgang bij.
                </p>
                <p className="project-learning">
                  <strong>Wat ik heb geleerd:</strong> informatie structureren en taken, deadlines
                  en voortgang overzichtelijk in een dashboard weergeven.
                </p>
                <div className="project-tags">
                  <span>Taken beheren</span><span>Kalender</span><span>Voortgang</span>
                </div>
                <div className="project-links">
                  <a href="https://eraydemirci.vercel.app" target="_blank" rel="noreferrer">
                    Live website <ArrowIcon />
                  </a>
                </div>
              </article>
            </section>

            <section className="section-block" id="ervaring">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">MIJN ACHTERGROND</p>
                  <h2>Werkervaring<span className="heading-period">.</span></h2>
                </div>
              </div>
              <div className="timeline">
                <article className="timeline-item">
                  <span className="timeline-dot" />
                  <div className="timeline-title">
                    <h3>Maaltijdbezorger</h3>
                    <span>Vanaf 16 jaar</span>
                  </div>
                  <p>Maaltijden zelfstandig en op tijd bezorgen. Verantwoordelijk, flexibel en gewend om door te pakken.</p>
                </article>
                <article className="timeline-item">
                  <span className="timeline-dot" />
                  <div className="timeline-title">
                    <h3>Vakkenvuller · Jumbo</h3>
                    <span>13–15 jaar</span>
                  </div>
                  <p>Schappen aanvullen, producten netjes presenteren en klantvriendelijk samenwerken in een team.</p>
                </article>
              </div>
            </section>
          </div>

          <aside className="side-column">
            <section className="section-block skills-section">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">WAAR IK MEE WERK</p>
                  <h2>Skills<span className="heading-period">.</span></h2>
                </div>
              </div>
              <ul className="skill-list">
                {skills.map((skill) => (
                  <li key={skill.label}>
                    <span>{skill.label}</span>
                    <span className="skill-category">{skill.level}</span>
                  </li>
                ))}
              </ul>
              <p className="soft-skills"><strong>Ook belangrijk:</strong> samenwerken, communiceren, technische zaken uitleggen en klantgericht werken.</p>
            </section>

            <section className="section-block education-section">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">MIJN STUDIE</p>
                  <h2>Opleiding<span className="heading-period">.</span></h2>
                </div>
              </div>
              <article className="education-item">
                <span className="education-status">HUIDIG</span>
                <h3>MBO Utrecht</h3>
                <p>Software Developer · niveau 4</p>
              </article>
              <article className="education-item">
                <h3>Globe College</h3>
                <p>Mavo · diploma behaald</p>
              </article>
            </section>

            <section className="section-block extras-section">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">BUITEN HET CODEREN</p>
                  <h2>Overig<span className="heading-period">.</span></h2>
                </div>
              </div>
              <dl className="details-list">
                <div><dt>Talen</dt><dd>Nederlands, Turks, Engels</dd></div>
                <div><dt>Rijbewijs</dt><dd>B</dd></div>
                <div><dt>Interesses</dt><dd>Voetbal (teamsport)</dd></div>
              </dl>
            </section>
          </aside>
        </div>
      </main>

      <footer className="site-footer page-width">
        <span>Eray Demirci <span className="heading-period">·</span> CV & portfolio</span>
        <a href="mailto:eyaydemirci_@outlook.com">Laten we kennismaken <ArrowIcon /></a>
      </footer>
    </>
  )
}

export default App
