import { ArrowUpRight } from "react-bootstrap-icons";
import { experiences } from "../data/resume";

export default function Experience({ onOpenDemo }) {
  return (
    <section
      className="section experienceSection"
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className="container">
        <header className="sectionHeader">
          <div>
            <p className="eyebrow">01 / Experience</p>
            <h2 className="sectionTitle" id="experience-title">
              Production impact, at a glance.
            </h2>
          </div>
          <p className="sectionLead">
            Shipping mobile AR, cloud backends,
            <br />
            and autonomous RL pipelines.
          </p>
        </header>

        <div className="timeline">
          {experiences.map((experience) => (
            <article key={experience.company} className="timelineItem">
              <div className="timelineAside">
                <span className="timelineDot" aria-hidden="true" />
                <p className="timelineDates">
                  <time dateTime={experience.start}>
                    {experience.dates.split(" — ")[0]}
                  </time>
                  <span aria-hidden="true"> — </span>
                  <time dateTime={experience.end}>
                    {experience.dates.split(" — ")[1]}
                  </time>
                </p>
                <p className="smallLabel">{experience.location}</p>
              </div>

              <div className="timelineContent">
                <div className="timelineHeadingRow">
                  <div>
                    <p className="timelineCompany">{experience.company}</p>
                    <h3 className="timelineRole">{experience.role}</h3>
                  </div>
                  <a
                    className="textLink experienceTopLink"
                    href={experience.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {experience.linkLabel} <ArrowUpRight aria-hidden="true" />
                  </a>
                </div>

                <p className="timelineSummary">{experience.summary}</p>

                {experience.metrics && (
                  <div
                    className="metricStrip"
                    aria-label={`${experience.company} key metrics`}
                  >
                    {experience.metrics.map((m) => (
                      <div className="metricPill" key={m.label}>
                        <strong>{m.value}</strong>
                        <span>{m.label}</span>
                      </div>
                    ))}
                  </div>
                )}

                {experience.highlights.length > 0 && (
                  <ul className="timelineBullets">
                    {experience.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                )}

                <div className="timelineFooter">
                  <div
                    className="chipRow"
                    aria-label={`${experience.company} technologies`}
                  >
                    {experience.skills.map((skill) => (
                      <span className="chip" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>

                  {experience.company === "Korotu Technology" && onOpenDemo && (
                    <button
                      type="button"
                      className="inlineDemoBtn"
                      onClick={() => onOpenDemo("lidar")}
                    >
                      Try LiDAR Filter Sim ↓
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
