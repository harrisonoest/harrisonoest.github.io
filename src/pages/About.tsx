import { Link } from "react-router-dom";
import { ContentColumn } from "../molecules/ContentColumn";
import "./About.css";

export function About() {
  const experiences = [
    {
      title: "Back End Lead Engineer",
      company: "Nagrastar, LLC",
      period: "February 2025 - Present",
      description: [
        "Design and deploy AWS cloud infrastructure for high-availability production services",
        "Develop responsive React/TypeScript frontend features",
        "Optimize performance of Rust microservices",
        "Lead sprint planning and architectural decisions",
      ],
    },
    {
      title: "Software Developer",
      company: "Nagrastar, LLC",
      period: "March 2023 - February 2025",
      description: [
        "Enhanced Qt applications with critical features",
        "Built and maintained Node.js server for data standardization",
        "Introduced bash automation scripts for build processes and deployment workflows",
      ],
    },
    {
      title: "Software Developer II",
      company: "Electro Magnetic Applications",
      period: "February 2022 - March 2023",
      description: [
        "Led UI/Core team of 4 developers",
        "Integrated CAD visualization APIs",
        "Developed a Linux installer supporting multiple distributions",
      ],
    },
    {
      title: "Software Developer I",
      company: "Electro Magnetic Applications",
      period: "February 2021 - February 2022",
      description: [
        "Developed C#/C++ commercial simulation software",
        "Improved existing applications through algorithm optimization and memory management techniques",
      ],
    },
  ];

  const skills = [
    {
      category: "Languages",
      items: ["TypeScript", "Rust", "C#", "Python", "Bash", "Go"],
    },
    {
      category: "Frameworks",
      items: ["React", "Node.js", "QML", "Qt"],
    },
    {
      category: "Databases",
      items: ["MongoDB", "PostgreSQL", "MySQL"],
    },
    {
      category: "Infrastructure",
      items: ["AWS", "NGINX", "Docker", "Linux", "GitLab CI/CD"],
    },
  ];

  return (
    <div className="container">
      <section className="hero">
        <p className="prompt hero-prompt">
          <span className="user">harrison@dev</span>:~$ whoami
        </p>
        <h1 className="hero-title">
          Harrison Oest<span className="caret">▌</span>
        </h1>
        <p className="role">// Lead Back End Engineer</p>
        <p className="hero-bio">
          I'm a skilled developer with expertise in TypeScript, Rust, and cloud infrastructure.
          I specialize in designing high-availability production services, optimizing system performance,
          and leading development teams to deliver quality software solutions.
        </p>
        <div className="hero-actions">
          <Link to="/contact" className="button button--primary">
            $ get in touch
          </Link>
          <Link to="/projects" className="button button--ghost">
            $ view projects →
          </Link>
        </div>

        <div className="term" aria-label="Terminal output">
          <div className="term-bar" aria-hidden="true">
            <span className="dot r"></span>
            <span className="dot y"></span>
            <span className="dot g"></span>
            <span className="term-title">harrison@dev:~$</span>
          </div>
          <div className="term-body">
            <div><span className="g">$</span> ls skills/</div>
            <div className="out">
              typescript  rust  c#  python  bash  go  react  node.js  qml  qt
            </div>
            <div className="out">
              mongodb  postgresql  mysql  aws  nginx  docker  linux  gitlab-ci
            </div>
            <div><span className="g">$</span> cat experience.log --latest</div>
            <div className="out">2025.02 – present   Back End Lead Engineer @ Nagrastar, LLC</div>
            <div><span className="g">$</span> <span className="caret term-caret">▌</span></div>
          </div>
        </div>
      </section>

      <ContentColumn>
        <h2 className="section-title"><span className="hash">##</span>Skills</h2>
        <div className="skill-list">
          {skills.map((skillGroup) => (
            <div key={skillGroup.category} className="skill-row">
              <span className="skill-key">{skillGroup.category}</span>
              <span className="skill-vals">{skillGroup.items.join(" · ")}</span>
            </div>
          ))}
        </div>
      </ContentColumn>

      <ContentColumn>
        <h2 className="section-title"><span className="hash">##</span>Experience</h2>
        <div className="jobs">
          {experiences.map((exp) => (
            <article key={exp.title} className="job">
              <div className="job-head">
                <h3>{exp.title} <span className="at">@</span> {exp.company}</h3>
                <span className="period">[{exp.period}]</span>
              </div>
              <ul>
                {exp.description.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </ContentColumn>

      <ContentColumn>
        <h2 className="section-title"><span className="hash">##</span>Education</h2>
        <div className="jobs">
          <article className="job job--edu">
            <div className="job-head">
              <h3>B.S. Computer Science + Business <span className="at">@</span> Colorado School of Mines</h3>
              <span className="period">[May 2020]</span>
            </div>
          </article>
        </div>
      </ContentColumn>
    </div>
  );
}
