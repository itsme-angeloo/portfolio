import Image from "next/image";
import { resume } from "@/data/resume";

export function ResumeDocument() {
  return (
    <article className="resume-document" aria-labelledby="resume-document-name">
      <header className="resume-document__masthead">
        <div className="resume-document__identity">
          <p className="resume-document__eyebrow">ARTISAN / PROFILE DOCUMENT</p>
          <h2 id="resume-document-name" className="resume-document__name">{resume.name}</h2>
          <p className="resume-document__role">{resume.title}</p>
          <p className="resume-document__areas">{resume.supportingAreas}</p>
        </div>
        <Image
          src={resume.portrait}
          alt="Portrait of Angelo Garcia Loreno"
          width={800}
          height={800}
          sizes="(max-width: 480px) 80px, (max-width: 900px) 112px, 144px"
          className="resume-document__portrait"
        />
      </header>

      <div className="resume-document__contact">
        {[resume.contact.email, ...resume.contact.additionalEmails].map((email) => (
          <a key={email} href={`mailto:${email}`}>{email}</a>
        ))}
        <span aria-hidden="true">/</span>
        {resume.contact.links.map((link) => (
          <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
            {link.label} ↗
          </a>
        ))}
      </div>

      <section className="resume-document__section" aria-labelledby="resume-summary">
        <h3 id="resume-summary">Professional summary</h3>
        <p className="resume-document__summary">{resume.summary}</p>
      </section>

      <section className="resume-document__section" aria-labelledby="resume-experience">
        <h3 id="resume-experience">Professional experience</h3>
        <ol className="resume-document__entries">
          {resume.experience.map((entry) => (
            <li key={`${entry.organization}-${entry.role}`}>
              <div className="resume-document__entry-heading">
                <div>
                  <h4>{entry.role}</h4>
                  <p>{entry.organization}</p>
                </div>
                <time>{entry.period}</time>
              </div>
              <ul className="resume-document__responsibilities">
                {entry.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="resume-document__section" aria-labelledby="resume-competencies">
        <h3 id="resume-competencies">Technical competencies</h3>
        <div className="resume-document__competencies">
          {resume.competencies.map((group) => (
            <div key={group.label}>
              <h4>{group.label}</h4>
              <p>{group.items.join(" · ")}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="resume-document__section" aria-labelledby="resume-education">
        <h3 id="resume-education">Education</h3>
        <div className="resume-document__education">
          <div>
            <h4>{resume.education.degree}</h4>
            <p>{resume.education.institution}</p>
          </div>
          <time>{resume.education.period}</time>
        </div>
      </section>

      <section className="resume-document__section" aria-labelledby="resume-certifications">
        <h3 id="resume-certifications">Certifications</h3>
        <ul className="resume-document__certifications">
          {resume.certifications.map((certificate) => (
            <li key={certificate.title}>
              <span>{certificate.title}</span>
              <span>{certificate.issuer} · {certificate.date}</span>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
