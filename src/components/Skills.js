import { skillGroups } from "../data/resume";

export const Skills = () => (
  <section
    className="section skillsSection"
    id="tech"
    aria-labelledby="skills-title"
  >
    <div className="container">
      <header className="sectionHeader">
        <div>
          <p className="eyebrow">03 / Technical Skills</p>
          <h2 className="sectionTitle" id="skills-title">
            The stack I build with.
          </h2>
        </div>
        <p className="sectionLead">
          From embedded &amp; robotics
          <br />
          to iOS, ML, and cloud web.
        </p>
      </header>
      <div className="stackGroups" aria-label="Technical skills">
        {skillGroups.map((group, index) => (
          <div className="stackGroup" key={group.title}>
            <span className="stackNumber" aria-hidden="true">
              0{index + 1}
            </span>
            <h3>{group.title}</h3>
            <ul className="skillList">
              {group.items.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);
