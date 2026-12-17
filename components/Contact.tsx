import { profile } from "@/lib/data";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";
import SplitText from "./SplitText";
import Copy from "./Copy";

export default function Contact() {
  return (
    <section className="section wrap contact" id="contact">
      <Reveal>
        <span className="kicker">
          06 · <Copy plain="contact" themed="open channel" />
        </span>
      </Reveal>
      <SplitText
        as="h2"
        className="contact-title copy-plain"
        stagger={0.05}
        segments={[{ text: "Let's work " }, { text: "together.", gradient: true }]}
      />
      <SplitText
        as="h2"
        className="contact-title copy-themed"
        stagger={0.05}
        segments={[{ text: "Let's build something " }, { text: "worthy.", gradient: true }]}
      />
      <Reveal delay={0.1}>
        <p className="contact-sub">
          Open to senior full stack, DevOps &amp; platform engineering roles, freelance builds and high-impact collaborations.
        </p>
        <div className="ctas center">
          <Magnetic href={`mailto:${profile.email}`} className="btn btn-primary">
            ✉ {profile.email}
          </Magnetic>
          <Magnetic href={`tel:${profile.phoneRaw}`} className="btn btn-ghost">
            {profile.phone}
          </Magnetic>
          <Magnetic href={profile.linkedin} className="btn btn-ghost" external>
            LinkedIn ↗
          </Magnetic>
          <Magnetic href={profile.coverLetter} className="btn btn-ghost" external>
            Cover Letter ↗
          </Magnetic>
        </div>
        <div className="contact-cards">
          <a href={profile.whatsapp} className="panel" target="_blank" rel="noopener noreferrer">
            <span className="kicker">WhatsApp</span>
            {profile.phone}
          </a>
          <div className="panel">
            <span className="kicker">Location</span>
            {profile.location}
          </div>
          <div className="panel">
            <span className="kicker">Education</span>
            {profile.education}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
