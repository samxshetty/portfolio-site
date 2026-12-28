import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import Menu from "@/components/Menu";
import ProjectImage from "@/components/ProjectImage";
import ProjectLinks from "@/components/ProjectLinks";
import Spotlight from "@/components/Spotlight";
import ViewAll from "@/components/ViewAll";
import { certifications, experience, journey, projects, site, skills, techLogos } from "@/content/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  image: `${site.url}/images/profile.jpg`,
  jobTitle: "Student Developer",
  affiliation: { "@type": "CollegeOrUniversity", name: "NMAM Institute of Technology" },
  alumniOf: { "@type": "School", name: "Little Rock Indian School" },
  sameAs: [site.github, site.linkedin],
  knowsAbout: skills,
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a className="skip" href="#about">Skip to content</a>
      <Spotlight />
      <Menu />

      <div className="page">
        <header className="side">
          <div>
            <Image className="portrait" src="/images/profile.jpg" alt="Samridh S Shetty"
              width={192} height={192} sizes="96px" preload />
            <h1>Samridh&nbsp;S Shetty</h1>
            <p className="role">Student developer at NMAMIT, open to internships</p>
          </div>
          <div>
            <ul className="tech" aria-label="Tech stack">
              {techLogos.map((t) => (
                <li key={t.name}>
                  <img src={`/icons/${t.icon}.svg`} alt={t.name} title={t.name} width={24} height={24} />
                </li>
              ))}
            </ul>
            <div className="side-links">
              <a className="btn btn-light" href="/resume.pdf" target="_blank" rel="noopener">Resume</a>
              <a className="btn icon" href={site.github} target="_blank" rel="noopener" aria-label="GitHub" title="GitHub">
                <img src="/icons/github.svg" alt="" width={20} height={20} />
              </a>
              <a className="btn icon" href={site.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn" title="LinkedIn">
                <img src="/icons/linkedin.svg" alt="" width={18} height={18} />
              </a>
            </div>
          </div>
        </header>

        <main>
          <section id="about" aria-label="About">
            <p className="lead">
              I build MERN apps, work on AI/ML, and sharpen my problem-solving with DSA.
            </p>
            <p>
              I&apos;m a second-year Information Science and Engineering student at NMAM Institute
              of Technology, Nitte. I enjoy learning by doing, picking up new concepts through
              hands-on projects rather than just theory. I&apos;m also interested in AI/ML, and I
              hope to explore that space more deeply as I strengthen my fundamentals. Right now,
              my focus is on getting stronger at core programming and problem-solving while
              building projects that stretch my abilities.
            </p>
          </section>

          <section id="projects">
            <h2>Projects</h2>
            {projects.filter((p) => p.onHome).map((p) => (
              <article className="feature reveal" key={p.title}>
                <ProjectImage className="shot" project={p}>
                  <Image src={p.image!} alt="" width={1440} height={900}
                    sizes="(max-width: 960px) 94vw, 56vw" />
                </ProjectImage>
                <div className="proj-head">
                  <h3>{p.title}</h3>
                  {p.badge && <p className="badge">{p.badge}</p>}
                </div>
                <p>{p.description}</p>
                <p className="stack">{p.stack.join(", ")}</p>
                <ProjectLinks project={p} />
              </article>
            ))}
            <ViewAll href="/projects">View all {projects.length} projects</ViewAll>
          </section>

          <section id="experience">
            <h2>Experience</h2>
            {experience.map((e) => (
              <article className="entry reveal" key={e.role}>
                <p className="date">{e.dates}</p>
                <div>
                  <h3>{e.role}</h3>
                  <p className="org">{e.org}</p>
                  {e.points.map((pt) => <p key={pt}>{pt}</p>)}
                </div>
              </article>
            ))}
          </section>

          <section id="journey">
            <h2>Journey</h2>
            {journey.map((j) => (
              <article className="entry reveal" key={j.title}>
                <p className="date">{j.date}</p>
                <div><h3>{j.title}</h3><p>{j.text}</p></div>
              </article>
            ))}
          </section>

          <section id="certifications">
            <h2>Certifications</h2>
            {certifications.filter((c) => c.onHome).map((c) => (
              <article className="entry cert reveal" key={c.title}>
                <p className="date">{c.date}</p>
                <div><h3>{c.title}</h3><p>{c.by}</p></div>
              </article>
            ))}
            <ViewAll href="/certifications">View all {certifications.length} certifications</ViewAll>
          </section>

          <section id="contact">
            <h2>Let&apos;s build something.</h2>
            <p>
              I&apos;m looking for internships, and I&apos;m happy to collaborate with fellow
              students and startups.
            </p>
            {site.email ? <ContactForm email={site.email} /> : (
              <p className="links">
                <a className="btn btn-light" href={site.linkedin} target="_blank" rel="noopener">
                  Message me on LinkedIn <span aria-hidden="true">↗</span>
                </a>
              </p>
            )}
          </section>

          <footer>Developed by {site.name} in Udupi, India</footer>
        </main>
      </div>
    </>
  );
}
