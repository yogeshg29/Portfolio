import './Contact.css';
 
const CERTIFICATIONS = [
  'Data Structures and Algorithms (DSA)',
  'Generative AI & AI Tools',
  'DevOps Fundamentals',
  'Personal Branding & Professional Development',
];
 
export default function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="container">
        <div className="contact__grid">
 
          {/* ── Left: CTA ── */}
          <div className="contact__cta">
            <p className="section-label">Let's talk</p>
            <h2 className="contact__heading">
              Open to new<br />
              <span className="contact__heading-accent">opportunities.</span>
            </h2>
            <p className="contact__body">
              I'm actively looking for entry-level software engineering roles.
              If you have an opportunity that matches my skill set, I'd love to connect!
            </p>
            <div className="contact__buttons">
              <a
                href="mailto:guptayogesh0123@gmail.com"
                className="btn btn-primary"
              >
                <MailIcon /> Say Hello
              </a>
              <a
                href="/resume.pdf"
                download
                className="btn btn-outline"
              >
                <DownloadIcon /> Download Resume
              </a>
            </div>
            <div className="contact__info">
              <span className="contact__info-item"><PinIcon /> Kurla, Mumbai</span>
              <a
                href="tel:+917208579769"
                className="contact__info-item contact__info-link"
              >
                <PhoneIcon /> +91 72085 79769
              </a>
            </div>
          </div>
 
          {/* ── Right: Certifications ── */}
          <div className="contact__right">
            <div className="contact__certs">
              <h3 className="contact__certs-title">Certifications</h3>
              <ul className="contact__certs-list">
                {CERTIFICATIONS.map(cert => (
                  <li key={cert} className="contact__cert-item">
                    <CheckIcon /> {cert}
                  </li>
                ))}
              </ul>
            </div>
 
            <div className="contact__socials">
              <a
                href="https://github.com/yogeshg29"
                target="_blank"
                rel="noopener noreferrer"
                className="contact__social-btn"
              >
                <GitHubIcon /> github.com/yogeshg29
              </a>
              <a
                href="https://linkedin.com/in/yogesh-gupta"
                target="_blank"
                rel="noopener noreferrer"
                className="contact__social-btn"
              >
                <LinkedInIcon /> linkedin.com/in/yogesh-gupta
              </a>
            </div>
          </div>
        </div>
 
        <div className="contact__footer">
          <span>© {new Date().getFullYear()} Yogesh Gupta. Built with React.</span>
        </div>
      </div>
    </section>
  );
}
 
/* ─── Icons ─────────────────────────────────── */
function MailIcon() {
  return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="2,4 12,13 22,4"/></svg>;
}
function DownloadIcon() {
  return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7,10 12,15 17,10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>;
}
function PinIcon() {
  return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>;
}
function PhoneIcon() {
  return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .94h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7a2 2 0 011.72 2.02z"/></svg>;
}
function CheckIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent-light)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20,6 9,17 4,12"/></svg>;
}
function GitHubIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>;
}
function LinkedInIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>;
}