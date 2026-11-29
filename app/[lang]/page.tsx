import { notFound } from "next/navigation";
import {
  CV_PDF,
  EMAIL,
  GITHUB,
  LINKEDIN,
  ORBITEK,
  SOURCE_REPO,
  WHATSAPP,
  education,
  hasLocale,
  jobs,
  periodFor,
  projects,
  repos,
  stack,
  ui,
} from "@/lib/content";
import Hoop from "@/components/Hoop";
import Projects from "@/components/Projects";
import ContactForm from "@/components/ContactForm";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = ui[lang];
  const other = lang === "pt" ? "en" : "pt";

  return (
    <>
      <a className="skip" href="#conteudo">
        {t.skip}
      </a>

      <header className="topbar">
        <div className="wrap topbar-inner">
          <a className="brand" href={`/${lang}/`}>
            Jader Moura
          </a>
          <nav aria-label={lang === "pt" ? "Seções" : "Sections"} className="topnav">
            <a href="#projetos">{t.nav.projects}</a>
            <a href="#trajetoria">{t.nav.path}</a>
            <a href="#stack">{t.nav.stack}</a>
            <a href="#contato">{t.nav.contact}</a>
          </nav>
          <div className="topbar-actions">
            <a className="lang" href={`/${other}/`} hrefLang={other === "pt" ? "pt-BR" : "en"} lang={other === "pt" ? "pt-BR" : "en"}>
              <span className="lang-long">{t.switchLang}</span>
              <span className="lang-short" aria-hidden="true">
                {t.switchLangShort}
              </span>
            </a>
            <a className="btn btn-small" href={CV_PDF} download>
              {lang === "pt" ? "Currículo" : "Résumé"}
            </a>
          </div>
        </div>
      </header>

      <main id="conteudo">
        <section className="hero wrap" aria-labelledby="nome">
          <div className="hero-text">
            <p className="hero-role">{t.role}</p>
            <h1 id="nome">
              Jader
              <br />
              Moura
            </h1>
            <svg className="hem" viewBox="0 0 320 12" aria-hidden="true" focusable="false">
              <path d="M2 6 C 60 1, 120 11, 180 6 S 290 2, 318 6" />
            </svg>
            <p className="hero-lead">{t.heroLead}</p>
            <p className="hero-story">
              {t.heroStory} {t.heroNow}
            </p>
            <div className="hero-actions">
              <a className="btn" href="#projetos">
                {t.seeProjects}
              </a>
              <a className="btn btn-ghost" href={CV_PDF} download>
                {t.cv}
              </a>
            </div>
            <p className="hero-links">
              <a href={GITHUB} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
          </div>
          <Hoop alt={t.photoAlt} />
        </section>

        <section className="about wrap" aria-labelledby="sobre">
          <div className="about-text">
            <h2 id="sobre">{t.aboutTitle}</h2>
            {t.about.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <dl className="facts">
            {t.facts.map((f) => (
              <div key={f.t} className="fact">
                <dt>{f.n}</dt>
                <dd>{f.t}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Projects lang={lang} t={t} projects={projects} />

        <section id="trajetoria" className="section wrap" aria-labelledby="trajetoria-titulo">
          <div className="section-head">
            <h2 id="trajetoria-titulo">{t.pathTitle}</h2>
            <p>{t.pathLead}</p>
          </div>
          <div className="path-grid">
            <ol className="timeline">
              {jobs.map((job) => (
                <li key={job.company + job.period}>
                  <p className="tl-period">{periodFor(job.period, lang)}</p>
                  <div className="tl-body">
                    <h3>
                      {job.role[lang]}
                      <span className="tl-company">
                        {job.company}
                        {job.place ? `, ${job.place[lang]}` : ""}
                      </span>
                    </h3>
                    {job.points[lang].length > 1 ? (
                      <ul>
                        {job.points[lang].map((p) => (
                          <li key={p.slice(0, 30)}>{p}</li>
                        ))}
                      </ul>
                    ) : (
                      <p>{job.points[lang][0]}</p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
            <aside className="edu" aria-labelledby="formacao">
              <h3 id="formacao">{t.eduTitle}</h3>
              <ul>
                {education.map((e) => (
                  <li key={e.school + e.period}>
                    <span className="edu-title">{e.title[lang]}</span>
                    <span className="edu-meta">
                      {e.school}, {e.period}
                    </span>
                  </li>
                ))}
              </ul>
              <h3>{t.langsTitle}</h3>
              <p>{t.langs}</p>
            </aside>
          </div>
        </section>

        <section id="stack" className="section wrap" aria-labelledby="stack-titulo">
          <div className="section-head">
            <h2 id="stack-titulo">{t.stackTitle}</h2>
            <p>{t.stackLead}</p>
          </div>
          <div className="stack-grid">
            {stack.map((g) => (
              <div key={g.group.en}>
                <h3>{g.group[lang]}</h3>
                <ul>
                  {g.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="repos">
            <h3>{t.reposTitle}</h3>
            <p className="repos-lead">{t.reposLead}</p>
            <ul>
              {repos.map((r) => (
                <li key={r.name}>
                  <div className="repo-head">
                    <a href={r.url} target="_blank" rel="noopener noreferrer">
                      {r.name}
                    </a>
                    <span className="repo-lang">{r.lang}</span>
                  </div>
                  <p>{r.desc[lang]}</p>
                  {r.live ? (
                    <a className="repo-live" href={r.live} target="_blank" rel="noopener noreferrer">
                      {t.live}
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contato" className="section contact wrap" aria-labelledby="contato-titulo">
          <div className="section-head">
            <h2 id="contato-titulo">{t.contactTitle}</h2>
            <p>{t.contactLead}</p>
          </div>
          <div className="contact-grid">
            <ContactForm t={t.form} email={EMAIL} />
            <div className="channels">
              <h3>{t.channels}</h3>
              <ul>
                <li>
                  <span>E-mail</span>
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                </li>
                <li>
                  <span>WhatsApp</span>
                  <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                    +55 11 99177-9858
                  </a>
                </li>
                <li>
                  <span>LinkedIn</span>
                  <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                    linkedin.com/in/dev-jader
                  </a>
                </li>
                <li>
                  <span>GitHub</span>
                  <a href={GITHUB} target="_blank" rel="noopener noreferrer">
                    github.com/Jader-Moura-Lattarulo
                  </a>
                </li>
                <li>
                  <span>{t.customProjects}</span>
                  <a href={ORBITEK} target="_blank" rel="noopener noreferrer">
                    orbiteksolutions.com.br
                  </a>
                </li>
                <li>
                  <span>{lang === "pt" ? "Currículo" : "Résumé"}</span>
                  <a href={CV_PDF} download>
                    {t.cv}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <p>© 2026 Jader Moura Lattarulo</p>
          <p>
            {t.footer}{" "}
            <a href={ORBITEK} target="_blank" rel="noopener noreferrer">
              orbiteksolutions.com.br
            </a>
          </p>
          <p>
            <a href={SOURCE_REPO} target="_blank" rel="noopener noreferrer">
              {t.source}
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
