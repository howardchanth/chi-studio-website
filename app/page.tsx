const services = [
  {
    number: "01",
    title: "Architecture consulting",
    description:
      "Focused design conversations that turn early questions, constraints, and possibilities into a clear direction.",
    detail: "Ideas · options · design direction",
  },
  {
    number: "02",
    title: "Drawings & figures",
    description:
      "Clear, carefully composed visual deliverables for design conversations, presentations, and project coordination.",
    detail: "Plans · elevations · diagrams",
  },
  {
    number: "03",
    title: "Review & refinement",
    description:
      "Structured review cycles that keep comments organized and help each drawing communicate more precisely.",
    detail: "Markup · revisions · final files",
  },
];

const process = [
  ["01", "Brief", "We listen to the project goals, audience, source material, and constraints."],
  ["02", "Scope", "We agree on the deliverables, schedule, review points, and file formats."],
  ["03", "Develop", "Ideas become drawings and figures with a clear visual hierarchy."],
  ["04", "Review", "You respond at planned checkpoints and we refine the work together."],
  ["05", "Deliver", "Approved files are organized and prepared for their intended use."],
];

const faqs = [
  {
    question: "What can we ask the studio to prepare?",
    answer:
      "The initial focus is architecture consulting and drawing or figure deliverables. Each engagement begins by confirming the exact output, intended audience, level of detail, and required formats.",
  },
  {
    question: "What should we send to start a conversation?",
    answer:
      "A short project summary, the decision or communication challenge you are facing, any source drawings or references, your preferred deadline, and who will review the work are helpful starting points.",
  },
  {
    question: "How are revisions handled?",
    answer:
      "Review points and revision rounds are agreed as part of the scope. Consolidated feedback helps the work stay clear, efficient, and aligned with the project goals.",
  },
  {
    question: "Can you show completed client work?",
    answer:
      "Work is only published with the appropriate permission. Approved case studies and samples can be added here as the studio portfolio develops.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="CHI Studio home">
          <span className="brand-mark" aria-hidden="true">C</span>
          <span>
            <strong>CHI STUDIO</strong>
            <small>Architecture + drawings</small>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="#services">Services</a>
          <a href="#process">Process</a>
          <a href="#capabilities">Capabilities</a>
          <a href="#studio">Studio</a>
          <a href="#faq">FAQ</a>
        </nav>

        <a className="header-cta" href="#contact">Discuss a project</a>

        <details className="mobile-menu">
          <summary>Menu</summary>
          <nav aria-label="Mobile navigation">
            <a href="#services">Services</a>
            <a href="#process">Process</a>
            <a href="#capabilities">Capabilities</a>
            <a href="#studio">Studio</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Discuss a project</a>
          </nav>
        </details>
      </header>

      <section className="intro" id="top">
        <div className="intro-copy">
          <p className="eyebrow"><span /> Architecture consulting & drawing support</p>
          <h1>Clear ideas.<br />Precise drawings.<br /><em>Confident decisions.</em></h1>
          <p className="intro-text">
            A small, collaborative studio helping clients move projects forward
            through thoughtful architectural consulting and clear, presentation-ready
            drawings and figures.
          </p>
          <div className="button-row">
            <a className="button button-dark" href="#services">Explore services <span>↗</span></a>
            <a className="text-link" href="#process">See how we work <span>↓</span></a>
          </div>
        </div>

        <div className="intro-visual" aria-label="Abstract architectural plan and section study">
          <div className="drawing-meta drawing-meta-top">
            <span>STUDY / 001</span><span>NTS</span>
          </div>
          <div className="plan-grid">
            <span className="room room-a" />
            <span className="room room-b" />
            <span className="room room-c" />
            <span className="room room-d" />
            <span className="axis axis-x" />
            <span className="axis axis-y" />
            <span className="measure measure-a">4.20</span>
            <span className="measure measure-b">7.80</span>
            <span className="north">N<br />↑</span>
          </div>
          <div className="drawing-meta drawing-meta-bottom">
            <span>PLAN + FIGURE</span><span>CHI</span>
          </div>
        </div>

        <div className="intro-index" aria-hidden="true">01 — 06</div>
      </section>

      <section className="section services-section" id="services">
        <div className="section-heading">
          <p className="eyebrow"><span /> What we do</p>
          <h2>Useful work,<br /><em>clearly delivered.</em></h2>
        </div>
        <p className="section-lead">
          Every engagement is shaped around the decision, conversation, or presentation
          your project needs to support.
        </p>

        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="card-topline">
                <span>{service.number}</span><span>↗</span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <small>{service.detail}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="project-prompt">
        <p className="eyebrow eyebrow-light"><span /> Have a project taking shape?</p>
        <div>
          <h2>Start with the question<br />you need to answer.</h2>
          <a className="button button-light" href="#contact">Plan a conversation <span>↗</span></a>
        </div>
      </section>

      <section className="section process-section" id="process">
        <div className="section-heading">
          <p className="eyebrow"><span /> How we work</p>
          <h2>A process as clear<br /><em>as the drawings.</em></h2>
        </div>
        <div className="process-list">
          {process.map(([number, title, description]) => (
            <article className="process-step" key={number}>
              <span className="step-number">{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="step-arrow" aria-hidden="true">→</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section capabilities-section" id="capabilities">
        <div className="capabilities-heading">
          <div>
            <p className="eyebrow"><span /> Selected capabilities</p>
            <h2>Drawings that make<br /><em>the next step clearer.</em></h2>
          </div>
          <p>
            A developing set of services for communicating ideas, comparing options,
            and documenting design intent. Project examples will be published only
            when approved for public use.
          </p>
        </div>

        <div className="capability-grid">
          <article className="capability-card capability-wide">
            <div className="capability-art art-plan" aria-hidden="true">
              <i /><i /><i /><i /><b>01</b>
            </div>
            <div className="capability-copy">
              <span>Drawing sets</span>
              <h3>Plans, elevations & sections</h3>
              <p>Organized architectural views composed for clarity and consistent review.</p>
            </div>
          </article>
          <article className="capability-card">
            <div className="capability-art art-figure" aria-hidden="true">
              <i /><i /><i /><b>02</b>
            </div>
            <div className="capability-copy">
              <span>Presentation figures</span>
              <h3>Diagrams & visual narratives</h3>
              <p>Focused graphics that explain relationships, sequence, and design thinking.</p>
            </div>
          </article>
          <article className="capability-card">
            <div className="capability-art art-study" aria-hidden="true">
              <i /><i /><i /><b>03</b>
            </div>
            <div className="capability-copy">
              <span>Design studies</span>
              <h3>Options & comparison studies</h3>
              <p>Visual explorations that make tradeoffs easier to see and discuss.</p>
            </div>
          </article>
        </div>
      </section>

      <section className="studio-section" id="studio">
        <div className="studio-visual" aria-hidden="true">
          <div className="studio-shape shape-one" />
          <div className="studio-shape shape-two" />
          <div className="studio-shape shape-three" />
          <div className="studio-caption">TWO PEOPLE / ONE SHARED STANDARD</div>
        </div>
        <div className="studio-copy">
          <p className="eyebrow eyebrow-light"><span /> About the studio</p>
          <h2>Small by design.<br /><em>Close to the work.</em></h2>
          <p className="studio-intro">
            CHI Studio is a two-person architecture consulting practice built around
            careful thinking, direct collaboration, and well-made visual deliverables.
          </p>
          <p>
            A compact team means the people you speak with stay involved in the work.
            We value clear scopes, useful review moments, and drawings that respect both
            the idea and the audience.
          </p>
          <div className="studio-values">
            <span><strong>01</strong> Listen closely</span>
            <span><strong>02</strong> Draw precisely</span>
            <span><strong>03</strong> Communicate clearly</span>
          </div>
        </div>
      </section>

      <section className="section faq-section" id="faq">
        <div className="section-heading">
          <p className="eyebrow"><span /> Before we begin</p>
          <h2>Good questions,<br /><em>answered clearly.</em></h2>
        </div>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <details key={faq.question} open={index === 0}>
              <summary><span>{String(index + 1).padStart(2, "0")}</span>{faq.question}<i>+</i></summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div>
          <p className="eyebrow eyebrow-light"><span /> Start a conversation</p>
          <h2>Tell us what you are<br /><em>trying to make clear.</em></h2>
        </div>
        <div className="contact-card">
          <p>
            Share a short project summary, your desired deliverables, available source
            material, and preferred timing. We can begin by defining the right scope.
          </p>
          <div className="contact-status">
            <span>CONTACT CHANNEL</span>
            <strong>To be confirmed before launch</strong>
          </div>
          <p className="contact-note">
            The studio email, domain, and public inquiry method have not yet been approved.
          </p>
        </div>
      </section>

      <footer>
        <a className="brand brand-footer" href="#top" aria-label="Back to top">
          <span className="brand-mark">C</span>
          <span><strong>CHI STUDIO</strong><small>Architecture + drawings</small></span>
        </a>
        <p>Architecture consulting<br />Drawings & figures</p>
        <p className="footer-meta">Working website concept<br />© 2026 CHI Studio</p>
        <a className="back-top" href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
