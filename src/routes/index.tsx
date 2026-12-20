import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  Dribbble,
  Github,
  Instagram,
  Linkedin,
  MoveUpRight,
  Sparkles,
  Zap,
} from "lucide-react";

const socialLinks = [
  {
    label: "LinkedIn",
    handle: "in/sairam-nagarajan",
    href: "https://www.linkedin.com/in/sairam-nagarajan/",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    handle: "@sairam-nagarajan",
    href: "https://github.com/sairam-nagarajan",
    icon: Github,
  },
  {
    label: "Instagram",
    handle: "@sairam.design",
    href: "https://www.instagram.com/sairam.design/",
    icon: Instagram,
  },
  {
    label: "Behance",
    handle: "sairam-nagarajan",
    href: "https://www.behance.net/sairamnagarajan",
    icon: Asterisk,
  },
  {
    label: "X / Twitter",
    handle: "@sairamdesign",
    href: "https://x.com/sairamdesign",
    icon: MoveUpRight,
  },
  {
    label: "Dribbble",
    handle: "@sairamdesign",
    href: "https://dribbble.com/sairamdesign",
    icon: Dribbble,
  },
];

const projects = [
  {
    number: "01",
    name: "Meridian",
    type: "Fintech · Product design",
    summary: "A calmer way to see the whole financial picture.",
    art: "meridian",
    tags: ["Product strategy", "UX / UI", "Design system"],
  },
  {
    number: "02",
    name: "Goodfolk",
    type: "Community · Brand & web",
    summary: "Making it easier to find your people, right around the corner.",
    art: "goodfolk",
    tags: ["Identity", "Web design", "Creative code"],
  },
  {
    number: "03",
    name: "Aster",
    type: "Wellbeing · Digital product",
    summary: "A softer space for building habits that actually last.",
    art: "aster",
    tags: ["Product design", "Prototyping", "Mobile"],
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sairam Nagarajan — Digital designer & developer" },
      {
        name: "description",
        content:
          "The portfolio of Sairam Nagarajan: thoughtful digital design, creative development, and selected projects made with care.",
      },
      {
        property: "og:title",
        content: "Sairam Nagarajan — Digital designer & developer",
      },
      {
        property: "og:description",
        content:
          "Thoughtful digital design and creative development, made with care.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PortfolioHome,
});

function PortfolioHome() {
  return (
    <main className="portfolio-shell">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Sairam Nagarajan, home">
          Sairam <span>Nagarajan</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#socials">Socials</a>
        </nav>
        <a className="header-cta" href="#contact">
          Let’s talk <ArrowUpRight aria-hidden="true" size={15} />
        </a>
      </header>

      <section className="hero section-wrap" id="top" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="eyebrow hero-eyebrow">
            <span className="status-dot" />
            <span>Independent digital designer & developer</span>
          </div>
          <h1 id="hero-title">
            I make digital
            <br />
            feel a little more
            <br />
            <em>human.</em>
          </h1>
          <p className="hero-intro">
            Equal parts thoughtful design and hands-on code. I turn big, messy
            ideas into clear, useful experiences people love to come back to.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              Explore my work <ArrowDown aria-hidden="true" size={16} />
            </a>
            <a className="text-link" href="#about">
              A little about me <ArrowRight aria-hidden="true" size={16} />
            </a>
          </div>
          <div className="hero-footnote">
            <span>Thoughtful by nature.</span>
            <span>Curious by default.</span>
          </div>
        </div>

        <div className="hero-art" aria-label="Abstract orbital illustration">
          <div className="art-glow" />
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />
          <div className="orbit-core">
            <span className="core-spark"><Sparkles aria-hidden="true" size={22} /></span>
            <span className="core-monogram">SN</span>
            <span className="core-caption">IDEAS IN MOTION</span>
          </div>
          <div className="orbit-chip orbit-chip-design">
            <span className="chip-icon"><Asterisk aria-hidden="true" size={15} /></span>
            <span>DESIGN</span>
          </div>
          <div className="orbit-chip orbit-chip-code">
            <span className="chip-icon"><Zap aria-hidden="true" size={14} /></span>
            <span>DEVELOPMENT</span>
          </div>
          <div className="orbit-chip orbit-chip-thought">
            <span className="thought-dot" />
            <span>MADE WITH INTENTION</span>
          </div>
          <div className="art-index">FIG. 01 <span>—</span> A CREATIVE PRACTICE</div>
        </div>

        <a className="scroll-cue" href="#work">
          <span className="scroll-line" />
          <span>Scroll to explore</span>
          <ArrowDown aria-hidden="true" size={14} />
        </a>
        <span className="hero-coordinate" aria-hidden="true">01 — 04</span>
      </section>

      <div className="ticker" aria-label="Design with intention, build with care">
        <div className="ticker-track" aria-hidden="true">
          {Array.from({ length: 2 }, (_, index) => (
            <span className="ticker-group" key={index}>
              <span>Design with intention</span><Asterisk />
              <span>Build with care</span><Asterisk />
              <span>Make it matter</span><Asterisk />
              <span>Stay curious</span><Asterisk />
            </span>
          ))}
        </div>
      </div>

      <section className="work-section" id="work" aria-labelledby="work-title">
        <div className="section-wrap">
          <div className="section-heading work-heading">
            <div>
              <p className="eyebrow section-kicker"><span>01</span> SELECTED WORK</p>
              <h2 id="work-title">A few things<br /><em>made with care.</em></h2>
            </div>
            <p className="section-aside">
              A small collection of digital worlds, useful details, and ideas
              brought to life.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <a className={`project-art project-art--${project.art}`} href="#contact" aria-label={`Ask me about ${project.name}`}>
                  <div className="project-art-topline">
                    <span>PROJECT / {project.number}</span>
                    <span className="art-open"><ArrowUpRight aria-hidden="true" size={15} /></span>
                  </div>
                  {project.art === "meridian" && <MeridianPreview />}
                  {project.art === "goodfolk" && <GoodfolkPreview />}
                  {project.art === "aster" && <AsterPreview />}
                </a>
                <div className="project-meta">
                  <div className="project-title-row">
                    <div>
                      <p className="project-type">{project.type}</p>
                      <h3>{project.name}</h3>
                    </div>
                    <a className="project-arrow" href="#contact" aria-label={`Ask me about ${project.name}`}>
                      <ArrowUpRight aria-hidden="true" size={19} />
                    </a>
                  </div>
                  <p className="project-summary">{project.summary}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="sample-note">Selected concept projects — replace with your real work when ready.</p>
        </div>
      </section>

      <section className="about-section" id="about" aria-labelledby="about-title">
        <div className="section-wrap about-layout">
          <div className="about-intro">
            <p className="eyebrow section-kicker"><span>02</span> THE PERSON BEHIND THE PIXELS</p>
            <h2 id="about-title">Good work<br />starts with<br /><em>good questions.</em></h2>
            <p className="about-copy">
              I bring design and development together to make ambitious ideas
              feel simple, useful, and unmistakably human. From first sketch to
              final detail, I care about how it works just as much as how it feels.
            </p>
            <a className="text-link about-link" href="#contact">
              Get to know my approach <ArrowRight aria-hidden="true" size={16} />
            </a>
          </div>
          <div className="about-side">
            <div className="about-manifesto">
              <span className="manifesto-mark"><Asterisk aria-hidden="true" size={25} /></span>
              <p>Make it clear.<br /><em>Make it feel.</em><br />Make it useful.</p>
              <span className="manifesto-caption">A LITTLE PERSONAL MANIFESTO</span>
            </div>
            <div className="principles-grid">
              <div className="principle">
                <span className="principle-number">01</span>
                <h3>Listen first</h3>
                <p>Find the real problem before reaching for a pretty solution.</p>
              </div>
              <div className="principle">
                <span className="principle-number">02</span>
                <h3>Make it matter</h3>
                <p>Every interaction earns its place. Nothing is there just to fill space.</p>
              </div>
              <div className="principle">
                <span className="principle-number">03</span>
                <h3>Stay curious</h3>
                <p>Try a new angle, test the details, and keep learning in the open.</p>
              </div>
              <div className="principle">
                <span className="principle-number">04</span>
                <h3>Finish together</h3>
                <p>Good collaboration makes the work sharper and the process kinder.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="social-section" id="socials" aria-labelledby="social-title">
        <div className="section-wrap">
          <div className="section-heading social-heading">
            <div>
              <p className="eyebrow section-kicker"><span>03</span> FIND ME AROUND</p>
              <h2 id="social-title">Same person,<br /><em>different tabs.</em></h2>
            </div>
            <p className="section-aside">
              Notes, works in progress, and a few things I found interesting.
              Come say hello wherever you feel at home.
            </p>
          </div>
          <div className="social-grid">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a className="social-card" href={social.href} target="_blank" rel="noreferrer" key={social.label}>
                  <span className="social-icon"><Icon aria-hidden="true" size={19} strokeWidth={1.7} /></span>
                  <span className="social-copy">
                    <span className="social-name">{social.label}</span>
                    <span className="social-handle">{social.handle}</span>
                  </span>
                  <ArrowUpRight className="social-arrow" aria-hidden="true" size={17} />
                </a>
              );
            })}
          </div>
          <p className="sample-note social-note">Social usernames are examples for now; send your real links to personalize this section.</p>
        </div>
      </section>

      <footer className="contact-section" id="contact">
        <div className="section-wrap contact-wrap">
          <div className="contact-kicker eyebrow"><span className="status-dot" /> A GOOD THING STARTS WITH A HELLO</div>
          <h2>Have a good one<br />in <em>mind?</em></h2>
          <p>Let’s make something useful, lovely, and a little unexpected.</p>
          <a className="button button-primary contact-button" href="mailto:hello@example.com">
            Start a conversation <ArrowUpRight aria-hidden="true" size={17} />
          </a>
          <div className="contact-bottom">
            <a className="wordmark footer-wordmark" href="#top">Sairam <span>Nagarajan</span></a>
            <span>Designed with intent <Asterisk aria-hidden="true" size={13} /> built with care</span>
            <a className="back-to-top" href="#top">Back to top <ArrowUpRight aria-hidden="true" size={14} /></a>
          </div>
        </div>
      </footer>
    </main>
  );
}

function MeridianPreview() {
  return (
    <div className="meridian-window" aria-hidden="true">
      <div className="meridian-nav">
        <span className="meridian-brand"><span className="brand-orb" />meridian</span>
        <span className="meridian-avatar">SN</span>
      </div>
      <div className="meridian-content">
        <span className="preview-label">MONDAY, JUNE 16</span>
        <p className="meridian-greeting">Good morning, Sairam <span>✳</span></p>
        <div className="balance-card">
          <span className="preview-label">TOTAL BALANCE</span>
          <strong>$24,680<span>.50</span></strong>
          <span className="balance-change">↗ &nbsp;4.8% this month</span>
          <div className="balance-chart"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
        </div>
        <div className="meridian-lower">
          <div className="spend-card"><span className="preview-label">THIS MONTH</span><strong>$2,840</strong><span>of $4,000 budget</span><div className="spend-track"><i /></div></div>
          <div className="spend-card small-spend"><span className="preview-label">SAVINGS GOAL</span><strong>68%</strong><span>summer getaway</span><div className="spend-track"><i /></div></div>
        </div>
      </div>
    </div>
  );
}

function GoodfolkPreview() {
  return (
    <div className="goodfolk-canvas" aria-hidden="true">
      <div className="goodfolk-nav"><span>goodfolk<span className="goodfolk-star">✳</span></span><span>Find your kind of local.</span><span className="goodfolk-menu">MENU <i>↗</i></span></div>
      <div className="goodfolk-layout">
        <div className="goodfolk-copy"><span className="goodfolk-eyebrow">A LITTLE CLOSER TO HOME</span><p>Good things<br />grow <em>here.</em></p><span className="goodfolk-action">FIND YOUR PEOPLE &nbsp; ↗</span></div>
        <div className="goodfolk-art">
          <span className="goodfolk-disc disc-one" /><span className="goodfolk-disc disc-two" /><span className="goodfolk-disc disc-three" />
          <span className="goodfolk-seal">G<br /><i>✳</i><br />F</span>
          <span className="goodfolk-label">YOUR NEIGHBOURHOOD, REIMAGINED</span>
        </div>
      </div>
      <div className="goodfolk-bottom"><span>PEOPLE MAKE PLACES</span><span>01 / 03 &nbsp; — &nbsp; COMMUNITY</span></div>
    </div>
  );
}

function AsterPreview() {
  return (
    <div className="aster-canvas" aria-hidden="true">
      <div className="aster-glow" />
      <div className="aster-top"><span className="aster-logo">aster<span>✳</span></span><span className="aster-avatar">S</span></div>
      <div className="aster-greeting"><span className="preview-label">TUESDAY, 7:42 AM</span><p>A fresh start,<br /><em>at your pace.</em></p></div>
      <div className="aster-habit-card"><span className="habit-icon">☼</span><span className="habit-copy"><strong>Morning pages</strong><small>5 min · Just for you</small></span><span className="habit-check">✓</span></div>
      <div className="aster-streak"><div><span className="preview-label">YOUR GENTLE STREAK</span><strong>6 <small>days</small></strong></div><div className="streak-dots"><i /><i /><i /><i /><i /><i className="today" /><i /></div></div>
      <span className="aster-caption">A LITTLE SPACE TO BEGIN AGAIN</span>
    </div>
  );
}