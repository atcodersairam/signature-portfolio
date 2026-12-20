import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ExternalLink,
  Instagram,
  Twitter,
  Youtube,
  Facebook,
  Quote,
  Film,
  Users,
  Landmark,
  Heart,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "Thalapathy Vijay — From Cinema to Public Life | An Era of Cinema. A New Chapter.",
      },
      {
        name: "description",
        content:
          "A premium digital experience celebrating the cinematic legacy and public journey of Thalapathy Vijay — from Tamil cinema icon to political leadership in Tamil Nadu.",
      },
      {
        property: "og:title",
        content: "Thalapathy Vijay — From Cinema to Public Life",
      },
      {
        property: "og:description",
        content:
          "Celebrating the journey, influence, and evolving public legacy of Thalapathy Vijay.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VijayArchive,
});

const journeyMilestones = [
  {
    year: "1974",
    title: "Born in Madras",
    description:
      "Joseph Vijay Chandrasekhar is born on 22 June 1974 to filmmaker S. A. Chandrasekhar and singer Shoba Chandrasekhar.",
  },
  {
    year: "1984",
    title: "Screen Debut",
    description:
      "Appears as a child artist in Vetri, directed by his father — the first of several early roles in family productions.",
  },
  {
    year: "1992",
    title: "Lead Debut",
    description:
      "Takes the lead role in Naalaiya Theerpu at age 18, marking the formal start of his career as a leading man.",
  },
  {
    year: "1996–97",
    title: "Romantic Breakthrough",
    description:
      "Poove Unakkaga and Kadhalukku Mariyadhai establish him as a major romantic hero. The latter earns him the Tamil Nadu State Film Award for Best Actor and the Kalaimamani honour.",
  },
  {
    year: "2004–07",
    title: "Action Superstardom",
    description:
      "Ghilli (2004), Thirupaachi (2005) and Pokkiri (2007) cement his status as one of Tamil cinema’s biggest commercial stars.",
  },
  {
    year: "2009",
    title: "Vijay Makkal Iyakkam",
    description:
      "Launches Vijay Makkal Iyakkam (VMI) on 26 July 2009 in Pudukkottai as a social-welfare organisation built on his extensive fan network.",
  },
  {
    year: "2012–18",
    title: "Blockbuster Peak",
    description:
      "Thuppakki, Kaththi, Mersal and Sarkar deliver critical and commercial high points, reinforcing the “Thalapathy” identity and social messaging on screen.",
  },
  {
    year: "2024",
    title: "Tamilaga Vettri Kazhagam",
    description:
      "On 2 February 2024, formally announces the political party Tamilaga Vettri Kazhagam (TVK), converting the organised fan base into a political movement.",
  },
  {
    year: "2026",
    title: "Electoral Mandate & Chief Minister",
    description:
      "TVK contests the Tamil Nadu Assembly elections and emerges as the single largest party. Vijay is sworn in as Chief Minister of Tamil Nadu on 10 May 2026.",
  },
];

const filmHighlights = [
  {
    title: "Ghilli",
    year: "2004",
    note: "The film that redefined mass appeal and set a new commercial benchmark.",
  },
  {
    title: "Thuppakki",
    year: "2012",
    note: "First non-Rajinikanth Tamil film to cross the ₹100-crore mark; a landmark action thriller.",
  },
  {
    title: "Kaththi",
    year: "2014",
    note: "Dual-role social drama that blended mass entertainment with agrarian and water issues.",
  },
  {
    title: "Mersal",
    year: "2017",
    note: "Triple-role medical-corruption narrative that further amplified the Thalapathy persona.",
  },
  {
    title: "Sarkar",
    year: "2018",
    note: "Electoral-politics themed action drama that continued the social-messaging trajectory.",
  },
  {
    title: "Leo",
    year: "2023",
    note: "One of the highest-grossing films of his career, reinforcing pan-India reach.",
  },
];

const quotes = [
  {
    text: "It is my long-term intention and desire to help the people of Tamil Nadu, who gave me name, fame, and everything after my parents.",
    context: "On announcing Tamilaga Vettri Kazhagam, February 2024",
  },
];

const socialLinks = [
  {
    label: "Instagram",
    handle: "@actorvijay",
    href: "https://www.instagram.com/actorvijay/",
    icon: Instagram,
  },
  {
    label: "X / Twitter",
    handle: "Official presence",
    href: "https://x.com/actorvijay",
    icon: Twitter,
  },
  {
    label: "Facebook",
    handle: "Actor Vijay",
    href: "https://www.facebook.com/actorvijay/",
    icon: Facebook,
  },
  {
    label: "YouTube",
    handle: "Official channel",
    href: "https://www.youtube.com/@actorvijay",
    icon: Youtube,
  },
];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#journey", label: "Journey" },
    { href: "#cinema", label: "Cinema" },
    { href: "#beyond", label: "Beyond Cinema" },
    { href: "#public-life", label: "Public Life" },
    { href: "#connect", label: "Connect" },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#101820]/90 backdrop-blur-md border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <a
          href="#top"
          className="font-display text-sm font-semibold tracking-[0.2em] text-[#F5F1E8] uppercase"
        >
          Thalapathy
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13px] font-medium tracking-wide text-[#A7A7A3] transition-colors hover:text-[#C5A46D]"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          aria-label="Toggle menu"
          className="flex h-9 w-9 items-center justify-center text-[#F5F1E8] md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <div className="flex flex-col gap-1.5">
            <span
              className={`block h-px w-5 bg-current transition ${open ? "translate-y-1.5 rotate-45" : ""}`}
            />
            <span className={`block h-px w-5 bg-current transition ${open ? "opacity-0" : ""}`} />
            <span
              className={`block h-px w-5 bg-current transition ${open ? "-translate-y-1.5 -rotate-45" : ""}`}
            />
          </div>
        </button>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-80 border-b border-white/5 bg-[#101820]/98" : "max-h-0"
        }`}
      >
        <div className="flex flex-col gap-1 px-5 py-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="py-2.5 text-sm font-medium text-[#F5F1E8]"
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-[#101820]"
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#101820] via-[#101820]/70 to-[#101820]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(197,164,109,0.08),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_80%,rgba(132,47,59,0.12),transparent_45%)]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(245,241,232,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(245,241,232,0.4) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-20 pt-32 sm:px-8 sm:pb-28 lg:px-10 lg:pb-32">
        <p className="mb-5 font-body text-xs font-medium uppercase tracking-[0.35em] text-[#C5A46D]">
          An archival portrait
        </p>
        <h1 className="max-w-4xl font-display text-[clamp(2.4rem,6.5vw,5.2rem)] font-semibold leading-[1.05] tracking-tight text-[#F5F1E8]">
          An era of cinema.
          <br />
          <span className="text-[#C5A46D]">A new chapter</span> of public life.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A7A7A3] sm:text-lg">
          Celebrating the journey, influence, and evolving public legacy of
          Thalapathy Vijay — from the screens of Tamil cinema to the stage of
          public service.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-6">
          <a
            href="#journey"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[#F5F1E8] transition-colors hover:text-[#C5A46D]"
          >
            Explore the journey
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 sm:block">
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-[#A7A7A3]/40 p-1.5">
          <div className="h-2 w-1 animate-pulse rounded-full bg-[#C5A46D]" />
        </div>
      </div>
    </section>
  );
}

function SectionHeader({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className="mb-12 max-w-2xl lg:mb-16">
      <p
        className={`mb-3 text-xs font-medium uppercase tracking-[0.3em] ${
          light ? "text-[#842F3B]" : "text-[#C5A46D]"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`font-display text-[clamp(1.85rem,4vw,2.75rem)] font-semibold leading-tight tracking-tight ${
          light ? "text-[#101820]" : "text-[#F5F1E8]"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed ${
            light ? "text-[#17191C]/75" : "text-[#A7A7A3]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

function JourneySection() {
  return (
    <section id="journey" className="relative bg-[#101820] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow="The Arc"
          title="A life in chapters"
          description="From a child actor on the sets of his father’s films to the leader of a statewide political movement — a chronological view of key public milestones."
        />

        <div className="relative">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-[#C5A46D]/60 via-[#C5A46D]/25 to-transparent md:left-1/2 md:-translate-x-px" />

          <ol className="space-y-12 md:space-y-16">
            {journeyMilestones.map((m, i) => {
              const isLeft = i % 2 === 0;
              return (
                <li
                  key={m.year}
                  className={`relative flex flex-col md:flex-row md:items-start ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className="absolute left-0 top-1.5 z-10 h-3.5 w-3.5 rounded-full border-2 border-[#C5A46D] bg-[#101820] md:left-1/2 md:-translate-x-1/2" />

                  <div
                    className={`ml-8 md:ml-0 md:w-1/2 ${
                      isLeft ? "md:pr-12 md:text-right" : "md:pl-12"
                    }`}
                  >
                    <span className="font-display text-sm font-semibold tracking-wider text-[#C5A46D]">
                      {m.year}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-semibold text-[#F5F1E8] sm:text-2xl">
                      {m.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A7A7A3] sm:text-[15px]">
                      {m.description}
                    </p>
                  </div>
                  <div className="hidden md:block md:w-1/2" />
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

function CinemaSection() {
  return (
    <section id="cinema" className="bg-[#17191C] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow="Cinematic Legacy"
          title="Selected milestones on screen"
          description="A curated selection of films that shaped public perception and commercial scale across three decades."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filmHighlights.map((f) => (
            <article
              key={f.title}
              className="group relative overflow-hidden rounded-sm border border-white/5 bg-[#101820]/60 p-6 transition-colors hover:border-[#C5A46D]/30 hover:bg-[#101820]"
            >
              <div className="mb-4 flex items-center justify-between">
                <Film className="h-5 w-5 text-[#C5A46D]/80" />
                <span className="font-display text-xs tracking-widest text-[#A7A7A3]">
                  {f.year}
                </span>
              </div>
              <h3 className="font-display text-xl font-semibold text-[#F5F1E8]">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A7A7A3]">
                {f.note}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-[#A7A7A3]/80">
          Filmography spans child roles from 1984 through lead performances across
          60+ films. Final cinematic chapter positioned around{" "}
          <em className="not-italic text-[#C5A46D]">Jana Nayagan</em>.
        </p>
      </div>
    </section>
  );
}

function BeyondCinema() {
  return (
    <section id="beyond" className="bg-[#F5F1E8] py-24 text-[#101820] sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          light
          eyebrow="Transition"
          title="Beyond the silver screen"
          description="The organised fan movement, social initiatives, and the deliberate shift from entertainment into public life."
        />

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="rounded-sm border border-[#101820]/10 bg-white/60 p-7">
            <Users className="mb-4 h-6 w-6 text-[#842F3B]" />
            <h3 className="font-display text-lg font-semibold">
              Vijay Makkal Iyakkam
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#17191C]/80">
              Formalised in 2009, the organisation channelled fan energy into
              welfare work — flood relief, education support and community service
              — creating a grassroots network that later informed political
              organisation.
            </p>
          </div>
          <div className="rounded-sm border border-[#101820]/10 bg-white/60 p-7">
            <Heart className="mb-4 h-6 w-6 text-[#842F3B]" />
            <h3 className="font-display text-lg font-semibold">
              Public engagement
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#17191C]/80">
              Over the years, public positions on issues ranging from Sri Lankan
              Tamil concerns to local protests and welfare causes were visible
              alongside the film career, building a reputation beyond cinema.
            </p>
          </div>
          <div className="rounded-sm border border-[#101820]/10 bg-white/60 p-7">
            <Landmark className="mb-4 h-6 w-6 text-[#842F3B]" />
            <h3 className="font-display text-lg font-semibold">
              From fans to cadre
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#17191C]/80">
              The conversion of the organised fan structure into the organisational
              base of Tamilaga Vettri Kazhagam marked a structural shift from
              celebrity following to political mobilisation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function PublicLifeSection() {
  return (
    <section id="public-life" className="bg-[#101820] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow="Public Life"
          title="Political journey"
          description="Documented milestones from the announcement of Tamilaga Vettri Kazhagam to the 2026 electoral outcome."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-sm border border-white/8 bg-[#17191C] p-8">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#C5A46D]">
              2 February 2024
            </p>
            <h3 className="mt-3 font-display text-2xl font-semibold text-[#F5F1E8]">
              Launch of TVK
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-[#A7A7A3]">
              Vijay announces Tamilaga Vettri Kazhagam, stating a long-term
              intention to serve the people of Tamil Nadu. The party is built on
              the existing network of fan units and positions itself around themes
              of social justice, secularism and administrative transparency.
            </p>
          </article>

          <article className="rounded-sm border border-white/8 bg-[#17191C] p-8">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#C5A46D]">
              2024–2025
            </p>
            <h3 className="mt-3 font-display text-2xl font-semibold text-[#F5F1E8]">
              Conferences & organisation
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-[#A7A7A3]">
              State-level conferences, including the Vikravandi event in October
              2024 and subsequent gatherings, establish organisational presence and
              messaging. Membership and unit structures expand rapidly across the
              state.
            </p>
          </article>

          <article className="rounded-sm border border-white/8 bg-[#17191C] p-8 lg:col-span-2">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#C5A46D]">
              April–May 2026
            </p>
            <h3 className="mt-3 font-display text-2xl font-semibold text-[#F5F1E8]">
              Assembly elections & oath of office
            </h3>
            <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-[#A7A7A3]">
              In the 2026 Tamil Nadu Legislative Assembly elections, TVK contests
              independently and emerges as the single largest party, winning 108 of
              234 seats in its first electoral outing. Vijay is sworn in as Chief
              Minister of Tamil Nadu on 10 May 2026.
            </p>
            <p className="mt-4 text-xs text-[#A7A7A3]/70">
              Figures and dates are drawn from contemporaneous public reporting.
              This site is an independent archival presentation and is not an
              official government or party publication.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function QuotesSection() {
  return (
    <section className="bg-[#17191C] py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Quote className="mx-auto mb-8 h-8 w-8 text-[#C5A46D]/60" />
        {quotes.map((q, i) => (
          <blockquote key={i}>
            <p className="font-editorial text-xl italic leading-relaxed text-[#F5F1E8] sm:text-2xl md:text-[1.65rem]">
              “{q.text}”
            </p>
            <footer className="mt-6 text-sm text-[#A7A7A3]">{q.context}</footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}

function ConnectSection() {
  return (
    <section id="connect" className="bg-[#101820] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow="Connect"
          title="Official channels"
          description="Verified social accounts associated with Actor Vijay. Links open in a new tab."
        />

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {socialLinks.map((s) => {
            const Icon = s.icon;
            return (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-sm border border-white/8 bg-[#17191C] px-5 py-4 transition-colors hover:border-[#C5A46D]/40 hover:bg-[#1c1e22]"
              >
                <Icon className="h-5 w-5 shrink-0 text-[#C5A46D]" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-[#F5F1E8]">{s.label}</p>
                  <p className="truncate text-xs text-[#A7A7A3]">{s.handle}</p>
                </div>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#A7A7A3] opacity-0 transition-opacity group-hover:opacity-100" />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#0c1015] py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-10">
        <div>
          <p className="font-display text-sm font-semibold tracking-[0.2em] text-[#F5F1E8] uppercase">
            Thalapathy
          </p>
          <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#A7A7A3]">
            An independent digital archive celebrating cinematic legacy and the
            beginning of a public chapter. Not affiliated with any political party
            or government office.
          </p>
        </div>
        <div className="flex flex-wrap gap-6 text-xs text-[#A7A7A3]">
          <a href="#journey" className="hover:text-[#C5A46D]">
            Journey
          </a>
          <a href="#cinema" className="hover:text-[#C5A46D]">
            Cinema
          </a>
          <a href="#public-life" className="hover:text-[#C5A46D]">
            Public Life
          </a>
          <a href="#connect" className="hover:text-[#C5A46D]">
            Connect
          </a>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-white/5 px-5 pt-6 sm:px-8 lg:px-10">
        <p className="text-[11px] text-[#A7A7A3]/70">
          © {new Date().getFullYear()} Independent archival presentation. All
          biographical and political facts drawn from publicly reported sources.
          Images and trademarks remain the property of their respective owners.
        </p>
      </div>
    </footer>
  );
}

function VijayArchive() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <Hero />
        <JourneySection />
        <CinemaSection />
        <BeyondCinema />
        <PublicLifeSection />
        <QuotesSection />
        <ConnectSection />
      </main>
      <Footer />
    </div>
  );
}
