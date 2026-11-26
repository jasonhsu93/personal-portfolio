import { otherProjects, profile } from "../data/resume";
import { InteractiveShowcase } from "./InteractiveShowcase";

export const Projects = ({ activeDemo, onChangeDemo }) => {
  return (
    <section
      className="section projectsSection"
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="container">
        <header className="sectionHeader">
          <div>
            <p className="eyebrow">02 / Projects &amp; Interactive Lab</p>
            <h2 className="sectionTitle" id="projects-title">
              Built to run in the real world.
            </h2>
          </div>
          <p className="sectionLead">
            Try interactive sims inspired by my work,
            <br />
            or scan the builds below.
          </p>
        </header>

        <InteractiveShowcase
          activeTab={activeDemo}
          onChangeTab={onChangeDemo}
        />

        <div className="projectsGrid" aria-label="Selected projects">
          {otherProjects.map((project, index) => (
            <article key={project.title} className="projectCard">
              <div className="projectMetaRow">
                <span className="projectNumber" aria-hidden="true">
                  0{index + 1} / {project.badge.toUpperCase()}
                </span>
                <a
                  className="projectLink"
                  aria-label={`${project.title} ${project.linkLabel}`}
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.linkLabel} ↗
                </a>
              </div>

              <div className="projectTitleRow">
                <h3 className="projectTitle">{project.title}</h3>
                {project.demoId && (
                  <button
                    type="button"
                    className="projectDemoPill"
                    onClick={() => {
                      onChangeDemo(project.demoId);
                      const el = document.getElementById("interactive-lab");
                      if (el)
                        el.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                  >
                    Live Sim ↑
                  </button>
                )}
              </div>

              <p className="projectMetricLine">{project.metric}</p>
              <p className="projectDesc">{project.description}</p>

              <div className="projectTags" aria-label={`${project.title} tech`}>
                {project.tags.map((tag) => (
                  <span key={tag} className="projectTag">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <aside
          className="creatorNote"
          id="creator"
          aria-label="Peezs tech review channel"
        >
          <div>
            <p className="eyebrow">Beyond the code</p>
            <h3>Peezs — Tech Review Channel</h3>
            <p>
              Hardware reviews, PC builds, and practical tech tutorials shared
              with a global audience.
            </p>
            <a
              className="textLink"
              href={profile.youtube}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit YouTube channel ↗
            </a>
          </div>
          <div className="creatorStats">
            <div>
              <strong>5K+</strong>
              <span>subscribers</span>
            </div>
            <div>
              <strong>2.3M+</strong>
              <span>views</span>
            </div>
            <div>
              <strong>67K+</strong>
              <span>watch hours</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};
