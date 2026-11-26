import { useEffect, useState, useCallback } from "react";
import "./App.css";
import { useScrollReveal } from "./hooks/useScrollReveal";
import headshotImg from "./assets/img/New Profile Picture.JPG";
import ubcCrestLogo from "./assets/img/logos/ubc-logo.svg";
import korotuLogo from "./assets/img/logos/korotu-icon.png";
import agrobotLogo from "./assets/img/logos/agrobot-logo.jpg";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Github,
  Linkedin,
  GeoAlt,
  Sun,
  Moon,
  TrophyFill,
} from "react-bootstrap-icons";
import { InteractiveShowcase } from "./components/InteractiveShowcase";
import { LegoRoamers } from "./components/LegoRoamers";
import {
  profile,
  ubcEducation,
  experiences,
  projects,
  skillGroups,
  creatorInfo,
} from "./data/resume";

function LegoBrickLogo() {
  return (
    <span className="legoLogo" aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}

function TechnicBeam({ moduleCode, label }) {
  return (
    <div className="technicBeam" aria-hidden="true">
      <span className="beamHole" />
      <span className="beamHole" />
      <span className="beamLabel">{`${moduleCode} // ${label}`}</span>
      <span className="beamLine" />
      <span className="beamHole" />
      <span className="beamHole" />
    </div>
  );
}

function CompanyBadge({ id, name }) {
  const src = id === "korotu" ? korotuLogo : agrobotLogo;
  return (
    <span className="expBadge logoTile">
      <img src={src} alt={`${name} logo`} className="orgLogoImg" />
    </span>
  );
}

function App() {
  const revealRef = useScrollReveal();
  const [theme, setTheme] = useState("light");
  const [activeDemo, setActiveDemo] = useState("basketbot");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const openDemo = useCallback((demoId) => {
    setActiveDemo(demoId);
    const el = document.getElementById("interactive-lab");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  }, []);

  return (
    <div className="Site" data-theme={theme} ref={revealRef}>
      <a className="skipLink" href="#main">
        Skip to content
      </a>

      {/* Floating LEGO Technic Beam Navbar */}
      <header className="navShell">
        <div className="navPill">
          <a className="brand" href="#top">
            <LegoBrickLogo />
            <span className="brandText">{profile.name}</span>
          </a>

          <nav className="navLinks" aria-label="Primary navigation">
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
          </nav>

          <div className="navRight">
            <a
              className="navIconBtn"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <Github size={16} />
            </a>
            <a
              className="navIconBtn"
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={15} />
            </a>
            <a className="navEmailBtn" href={`mailto:${profile.email}`}>
              Contact <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="navIconBtn"
              onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
              aria-label={
                theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
              }
              title={
                theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
              }
            >
              {theme === "dark" ? <Sun size={15} /> : <Moon size={14} />}
            </button>
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        {/* HERO — Intro + UBC Brick on Left, Framed Portrait Brick on Right */}
        <section className="heroSection" id="top" aria-labelledby="hero-title">
          <div className="container heroGrid">
            <div className="heroLeft">
              <p className="heroPill">
                <span className="statusDot" aria-hidden="true" />
                {profile.eyebrow}
              </p>

              <h1 id="hero-title">
                Hi, I’m{" "}
                <span className="nameHighlight">{profile.name}.</span>
              </h1>

              <p className="heroDesc">{profile.intro}</p>

              <div className="heroCtas">
                <a className="btnPrimary" href="#projects">
                  Explore projects <ArrowDown size={15} aria-hidden="true" />
                </a>
                <a className="btnGhost" href="#experience">
                  Experience
                </a>
                <a className="btnGhost" href={`mailto:${profile.email}`}>
                  Say hello <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>

              {/* UBC Education Brick near the top */}
              <article
                className="brickCard brickBlue heroEduCard"
                aria-label="Education"
              >
                <div className="heroEduRow">
                  <span className="logoTile ubcLogoTile">
                    <img
                      src={ubcCrestLogo}
                      alt="University of British Columbia crest"
                      className="ubcLogoImg"
                    />
                  </span>
                  <div className="heroEduBody">
                    <div className="eduTop">
                      <h2 className="heroEduSchool">{ubcEducation.school}</h2>
                      <span className="datePill">{ubcEducation.badge}</span>
                    </div>
                    <p className="eduSub">{ubcEducation.detail}</p>
                    <p className="eduMeta">{ubcEducation.honours}</p>
                  </div>
                </div>
              </article>
            </div>

            <figure className="heroPortraitWrap">
              <div className="brickCard brickYellow heroPhotoFrame">
                <div className="photoPinRow" aria-hidden="true">
                  <span className="pinHole" />
                  <span className="pinHole" />
                  <span className="pinLabel">{"UNIT // JHSU-01"}</span>
                  <span className="pinHole" />
                </div>
                <div className="heroPhotoInner">
                  <img
                    src={headshotImg}
                    alt="Jason Hsu at a baseball stadium"
                    className="heroPhotoImg"
                    fetchpriority="high"
                  />
                  <span className="heroPhotoCaption">
                    <GeoAlt size={12} aria-hidden="true" /> Sapporo, Japan
                  </span>
                </div>
              </div>
            </figure>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section
          className="section"
          id="experience"
          aria-labelledby="experience-title"
        >
          <div className="container">
            <TechnicBeam moduleCode="MOD 01" label="EXPERIENCE" />
            <header className="sectionHead">
              <div>
                <h2 id="experience-title">Where I’ve shipped code.</h2>
              </div>
              <p className="sectionSub">
                Production iOS AR, cloud APIs, and autonomous RL.
              </p>
            </header>

            <div className="expGrid">
              {experiences.map((exp, idx) => (
                <article
                  className={`bentoCard brickCard ${
                    idx === 0 ? "brickTeal" : "brickBlue"
                  } expCard`}
                  key={exp.id}
                >
                  <div className="expCardTop">
                    <div className="expIdentity">
                      <CompanyBadge id={exp.id} name={exp.company} />
                      <div>
                        <h3>{exp.company}</h3>
                        <p className="expRole">{exp.role}</p>
                      </div>
                    </div>
                    <span className="datePill">{exp.dates}</span>
                  </div>

                  <p className="cardSummary">{exp.summary}</p>

                  <div className="cardFooter">
                    <a
                      className="cardLink"
                      href={exp.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {exp.linkLabel}{" "}
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                    {exp.demoId && (
                      <button
                        type="button"
                        className="demoJumpBtn"
                        onClick={() => openDemo(exp.demoId)}
                      >
                        {exp.demoLabel} ↓
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS + LEGO ROBOTICS SMART HUB INTERACTIVE DEMOS SIDE BY SIDE */}
        <section
          className="section"
          id="projects"
          aria-labelledby="projects-title"
        >
          <div className="container">
            <TechnicBeam moduleCode="MOD 02" label="PROJECTS & SMART HUB" />
            <header className="sectionHead">
              <div>
                <h2 id="projects-title">Things I’ve built.</h2>
              </div>
              <p className="sectionSub">
                Test the live interactive sims on the Robotics Hub right beside
                the builds.
              </p>
            </header>

            <div className="projectsSplit">
              <div className="projListCol">
                {projects.map((proj, idx) => {
                  const brickColor =
                    idx === 0
                      ? "brickRed"
                      : idx === 1
                        ? "brickYellow"
                        : idx === 2
                          ? "brickBlue"
                          : "brickTeal";
                  return (
                    <article
                      className={`bentoCard brickCard ${brickColor} projCard ${
                        activeDemo === proj.demoId ? "projCardActive" : ""
                      }`}
                      key={proj.id}
                    >
                      <div className="projTop">
                        <span
                          className={`badgePill ${
                            proj.isWinner ? "badgePillWinner" : ""
                          }`}
                        >
                          {proj.isWinner && (
                            <TrophyFill
                              size={11}
                              className="winnerIcon"
                              aria-hidden="true"
                            />
                          )}
                          {proj.badge}
                        </span>
                        <div className="projActions">
                          {proj.demoId && (
                            <button
                              type="button"
                              className={`demoJumpBtn ${
                                activeDemo === proj.demoId
                                  ? "demoJumpBtnOn"
                                  : ""
                              }`}
                              onClick={() => openDemo(proj.demoId)}
                            >
                              {proj.demoLabel} →
                            </button>
                          )}
                          <a
                            className="cardLink"
                            href={proj.href}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {proj.linkLabel}{" "}
                            <ArrowUpRight size={13} aria-hidden="true" />
                          </a>
                        </div>
                      </div>

                      <h3 className="projTitle">{proj.name}</h3>
                      <p className="cardSummary">{proj.summary}</p>

                      <div className="tagRow">
                        {proj.tags.map((tag) => (
                          <span className="techTag" key={tag}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </article>
                  );
                })}
              </div>

              <div className="projDemoCol">
                <InteractiveShowcase
                  activeTab={activeDemo}
                  onChangeTab={setActiveDemo}
                  theme={theme}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT & TECHNICAL STACK */}
        <section className="section" id="about" aria-labelledby="about-title">
          <div className="container">
            <TechnicBeam moduleCode="MOD 03" label="ABOUT & PARTS LIST" />
            <header className="sectionHead">
              <div>
                <h2 id="about-title">A bit about me.</h2>
              </div>
              <p className="sectionSub">
                <GeoAlt size={13} aria-hidden="true" /> {profile.location}
              </p>
            </header>

            <div className="aboutSimpleGrid">
              <article className="bentoCard brickCard brickYellow aboutBioCard">
                <p className="eyebrow">Builder Notes</p>
                <p className="aboutText">{profile.aboutShort}</p>
              </article>

              <article
                className="bentoCard brickCard brickBlue skillsCard"
                id="skills"
                aria-label="Technical skills"
              >
                <p className="eyebrow">Parts &amp; Stack</p>
                <div className="skillsRows">
                  {skillGroups.map((group, gIdx) => (
                    <div className="skillGroupRow" key={group.title}>
                      <span className="skillGroupLabel">{group.title}</span>
                      <div className="tagRow">
                        {group.items.map((item) => (
                          <span
                            className={`techTag techTagGroup${gIdx}`}
                            key={item}
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* BEYOND SWE — Peezs neatly near the bottom */}
        <section className="creatorSection" aria-label="Peezs YouTube channel">
          <div className="container">
            <aside className="bentoCard brickCard brickRed creatorCard">
              <div>
                <p className="eyebrow">Beyond SWE</p>
                <h3>{creatorInfo.name} — YouTube</h3>
                <p className="cardSummary">{creatorInfo.summary}</p>
                <a
                  className="cardLink"
                  href={creatorInfo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit channel <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
              <div className="creatorStats">
                {creatorInfo.stats.map((st) => (
                  <div key={st.label}>
                    <strong>{st.value}</strong>
                    <span>{st.label}</span>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </section>
      </main>

      <footer className="siteFooter">
        <div className="container footerInner">
          <div>
            <p className="footerTitle">Let’s build something worth sharing.</p>
            <p className="footerSub">
              © {new Date().getFullYear()} {profile.name} · {profile.location}
            </p>
          </div>
          <div className="footerLinks">
            <a href={`mailto:${profile.email}`}>
              Email <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a href="#top" className="backTop">
              Top <ArrowUp size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>

      <LegoRoamers />
    </div>
  );
}

export default App;
