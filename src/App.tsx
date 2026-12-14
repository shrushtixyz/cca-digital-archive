import { useEffect, useMemo, useState } from "react";
import {
  archiveEntries,
  buildYearFilters,
  ccaAccents,
  collections,
  type ArchiveEntry,
  type YearFilter,
} from "./data/archive";
import { alumniClasses, alumniProfiles } from "./data/alumni";
import { PatternArt } from "./components/PatternArt";
import PixelGradient from "./components/PixelGradient";
import { noteColors, stickyNotes, type StickyNote } from "./data/notes";
import { fetchNotes, postNote } from "./lib/notesApi";

type View = "home" | "gallery" | "alumni" | "notes" | "contribute";

const MILESTONE_YEARS = new Set([1907, 2011, 2015]);

export default function App() {
  const [view, setView] = useState<View>("home");
  const [yearFilter, setYearFilter] = useState<YearFilter>("All");
  const [alumniYear, setAlumniYear] = useState<"All" | number>("All");
  const [collection, setCollection] = useState<string | null>(null);
  const [selected, setSelected] = useState<ArchiveEntry | null>(null);
  const [modalImage, setModalImage] = useState<string | undefined>();
  const [starred, setStarred] = useState<Set<string>>(
    () => new Set(archiveEntries.filter((e) => e.starred).map((e) => e.id)),
  );

  function openEntry(entry: ArchiveEntry) {
    setSelected(entry);
    setModalImage(entry.images?.[0] ?? entry.image);
  }
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [localEntries, setLocalEntries] = useState<ArchiveEntry[]>([]);
  const [savedNotes, setSavedNotes] = useState<StickyNote[]>([]);
  const [noteStatus, setNoteStatus] = useState<"idle" | "saving" | "error" | "wait">("idle");

  useEffect(() => {
    if (view !== "notes") return;
    fetchNotes()
      .then(setSavedNotes)
      .catch(() => {});
  }, [view]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (selected) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selected]);

  const allEntries = useMemo(
    () =>
      [...localEntries, ...archiveEntries].sort((a, b) => b.year - a.year),
    [localEntries],
  );

  const yearFilters = useMemo(() => buildYearFilters(allEntries), [allEntries]);

  const alumniYearFilters = useMemo(
    () => ["All" as const, ...alumniClasses.map((c) => c.year)],
    [],
  );

  const visibleAlumni = useMemo(() => {
    if (alumniYear === "All") return alumniClasses;
    return alumniClasses.filter((c) => c.year === alumniYear);
  }, [alumniYear]);

  const visible = useMemo(() => {
    return allEntries.filter((entry) => {
      const byYear = yearFilter === "All" || entry.year === yearFilter;
      const byCollection = collection ? entry.collection === collection : true;
      return byYear && byCollection;
    });
  }, [allEntries, yearFilter, collection]);

  function go(next: View, anchor?: string) {
    setView(next);
    setNavOpen(false);
    requestAnimationFrame(() => {
      if (anchor) {
        document.getElementById(anchor)?.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }

  function filterByYear(year: YearFilter) {
    setYearFilter(year);
    setCollection(null);
    go("gallery");
  }

  function toggleStar(id: string, e?: React.MouseEvent) {
    e?.stopPropagation();
    setStarred((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function handleContribute(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const title = String(data.get("title") || "Untitled contribution");
    const creators = String(data.get("creators") || "Anonymous")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const year = Number(data.get("year")) || new Date().getFullYear();
    const kind = String(data.get("kind") || "memory") as ArchiveEntry["kind"];
    const summary = String(data.get("summary") || "");
    const memory = String(data.get("memory") || "") || undefined;
    const program = String(data.get("program") || "IxD") as ArchiveEntry["program"];

    const patterns: ArchiveEntry["pattern"][] = [
      "sun",
      "grid",
      "wave",
      "blocks",
      "orbit",
      "frame",
      "bloom",
      "stripe",
    ];

    const entry: ArchiveEntry = {
      id: `local-${Date.now()}`,
      title,
      creators,
      year,
      program,
      kind,
      collection: kind === "thesis" ? "senior-thesis" : "memories",
      summary,
      memory,
      tags: ["IxD", "new"],
      accent: ccaAccents[Math.floor(Math.random() * ccaAccents.length)],
      pattern: patterns[Math.floor(Math.random() * patterns.length)],
      starred: true,
    };

    setLocalEntries((prev) => [entry, ...prev]);
    setStarred((prev) => new Set(prev).add(entry.id));
    setSubmitted(true);
    e.currentTarget.reset();
  }

  async function handleNote(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("website")) return; // honeypot for bots
    const to = String(data.get("to") || "").trim().slice(0, 80);
    const message = String(data.get("message") || "").trim().slice(0, 600);
    if (!to || !message) return;
    const last = Number(localStorage.getItem("lastNoteAt") || 0);
    if (Date.now() - last < 20000) {
      setNoteStatus("wait");
      return;
    }
    const from = String(data.get("from") || "").trim().slice(0, 80) || undefined;
    const color = String(data.get("color") || noteColors[0].value);
    const rot = Math.round((Math.random() * 5 - 2.5) * 10) / 10;
    setNoteStatus("saving");
    try {
      const saved = await postNote({ to, message, from, color, rot });
      localStorage.setItem("lastNoteAt", String(Date.now()));
      setSavedNotes((prev) => [saved, ...prev]);
      setNoteStatus("idle");
      form.reset();
    } catch {
      setNoteStatus("error");
    }
  }

  return (
    <>
      <header className={`site-nav ${scrolled ? "scrolled" : ""}`}>
        <button className="brand" onClick={() => go("home")} aria-label="Interaction Through Us home">
          <img
            className="brand-mark"
            src="/cca-lettermark.png"
            alt=""
            width={36}
            height={36}
          />
        </button>

        <button
          className="nav-toggle"
          aria-label="Menu"
          onClick={() => setNavOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav-links ${navOpen ? "open" : ""}`}>
          <button
            className={`nav-link ${view === "home" ? "active" : ""}`}
            onClick={() => go("home")}
          >
            Home
          </button>
          <button
            className={`nav-link ${view === "gallery" ? "active" : ""}`}
            onClick={() => go("gallery")}
          >
            Gallery
          </button>
          <button
            className={`nav-link ${view === "alumni" ? "active" : ""}`}
            onClick={() => go("alumni")}
          >
            Alumni
          </button>
          <button
            className={`nav-link ${view === "notes" ? "active" : ""}`}
            onClick={() => go("notes")}
          >
            Sticky Notes
          </button>
          <button
            className={`nav-link nav-cta ${view === "contribute" ? "active" : ""}`}
            onClick={() => go("contribute")}
          >
            Contribute
          </button>
        </nav>
      </header>

      {view === "home" && (
        <>
          <section className="hero" aria-label="Interaction Through Us">
            <div className="hero-frame" aria-hidden="true" />
            <PixelGradient />
            <div className="hero-content">
              <p className="section-kicker">CCA IxD Archive · Fall 2026</p>
              <h1 className="hero-brand">
                Interaction
                <span>Through Us</span>
              </h1>
              <p className="hero-lede">
                To make technology more meaningful, accessible, and delightful
                through exceptional interaction design.
              </p>
              <div className="hero-actions">
                <button className="btn btn-primary" onClick={() => go("gallery")}>
                  Enter the gallery
                </button>
                <button className="btn btn-ghost" onClick={() => go("contribute")}>
                  Add your story
                </button>
              </div>
            </div>
            <div className="hero-scroll">
              <i>↓</i>
              Scroll for IxD history
            </div>
          </section>

          <section className="section ixd-intro" id="ixd">
            <p className="section-kicker">Program history</p>
            <h2 className="section-title">Interaction Design at CCA</h2>
            <div className="ixd-definition">
              <span>What is interaction design?</span>
              <p>
                Interaction design is the design of how people use technology.
                From apps, websites, all the way to vehicle screens and financial
                charts everything digital is designed. You might not think that
                someone intentionally thought about your whole journey using a
                product from before you even pick it up to after you've finished
                your task, but the job of an interaction designer is to do so.
                Everything technology continues to get better and newer and
                interaction designers sit at the intersection of it.
              </p>
            </div>
            <p className="ixd-intro-lead">
              The Interaction Design program at California College of the Arts
              (CCA) was established in 2011 for undergraduates and expanded in
              2015 to include a graduate degree. It was made to imagine the
              future. In the creative capital of Silicon Valley, CCA IxD is the
              world’s first undergraduate interaction design program, and
              STEM-designated, home to alumni at Apple, Netflix, IDEO, YouTube,
              Pinterest, NASA, Google, and many other technology companies. Our
              program is also part of{" "}
              <a
                href="https://www.cca.edu/admissions/facts/"
                target="_blank"
                rel="noreferrer"
              >
                one of the best art and design schools
              </a>{" "}
              in the country.
            </p>

            <ol className="ixd-timeline">
              <li>
                <span className="year">1907</span>
                <h3>CCA founded</h3>
                <p>
                  Established as the School of the California Guild of Arts and
                  Crafts, with three teachers and 43 students.
                </p>
              </li>
              <li>
                <span className="year">2011</span>
                <h3>BFA in Interaction Design</h3>
                <p>
                  Launched in the fall of 2011 with founding chair Kristian
                  Simsarian, one of the first undergraduate IxD programs in the
                  world.
                </p>
              </li>
              <li>
                <span className="year">2015</span>
                <h3>MDes in Interaction Design</h3>
                <p>
                  Established four years later as a one-year, intensive graduate
                  program.
                </p>
              </li>
            </ol>

            <p className="ixd-history">
              Established in 1907 as the School of the California Guild of Arts and
              Crafts, California College of the Arts had just three teachers and 43
              students when it opened. Today, CCA employs 420 faculty members that
              serve just approximately 1,500 students enrolled in more than 40
              undergraduate, graduate, minor, and dual degree options. California
              College of the Arts is accredited by the WASC Senior College and
              University Commission (WSCUC), the National Association of Schools of
              Art and Design (NASAD), and the National Architectural Accrediting
              Board (NAAB).
            </p>
          </section>

          <section className="section letter-section" id="letter">
            <article className="letter">
              <h2 className="letter-title">A brief word</h2>
              <p>
                From the professors I love and learned so much from, to the classmates and alumni I miss dearly, everything I learned about interaction design was born here.
              </p>
              <p>
                Before coming here I didn’t even know what interaction design was, it opened my eyes to something I didn’t know I’d love and enjoy doing so much. The collection of faculty and people that make up this program are so pivotal in shaping my trajectory as a designer but also as a person. Design taught me that I aspire to build things that really impact and change lives. I found that more than visual design, I'm drawn to systems, fast iteration, and mapping end-to-end thinking. I am dedicated to delivering intuitive, scalable experiences and solving complex systems problems, working on numerous products from AI tooling and live marketplaces to mobile and desktop apps.
              </p>
              <p>
                I believe that everything is designed. Design can change just about everything about a product and it is a basis for how all our systems work. If a system does not work, it is not designed well. I believe I can understand the deeper system and how it works in order to design a better one. It was the people and classes I took here to understand that and the many projects that will never see the light of day. We don’t get to say goodbyes and thank all that impacted our journeys so I felt that this was important to create.
              </p>
              <p>
                This is an archive of the work, the people, and the things we never got to say. Browse the gallery, find the classmates you lost touch with, leave a sticky note for a professor who changed how you think. And if something is missing, add it.
              </p>
              <img
                className="letter-signature"
                src="/signature.png"
                alt="Shrushti’s signature"
              />
            </article>
          </section>

          <section className="section about" id="about">
            <div className="about-grid">
              <blockquote>
                Losing this space also makes us fear losing this community. The best
                thing we can do right now is stay connected.
              </blockquote>
              <div className="about-meta">
                <p>
                  IxD digital archive proposal by <strong>Shrushti</strong> for{" "}
                  <em>Telling Stories</em>, Fall 2026
                </p>
              </div>
            </div>
          </section>
        </>
      )}

      {view === "gallery" && (
        <section className="section" style={{ paddingTop: "calc(var(--nav-h) + 2rem)" }}>
          <div className="section-head">
            <div>
              <p className="section-kicker">
                {collection
                  ? collections.find((c) => c.id === collection)?.label
                  : yearFilter === "All"
                    ? "Full archive"
                    : `Year ${yearFilter}`}
              </p>
              <h2 className="section-title">Gallery</h2>
              <p className="section-sub">
                Student work and memories from the IxD community. Filter by year.
              </p>
            </div>
            {(collection || yearFilter !== "All") && (
              <button
                className="btn btn-ghost"
                onClick={() => {
                  setCollection(null);
                  setYearFilter("All");
                }}
              >
                Clear filters
              </button>
            )}
          </div>

          <div className="view-bar">
            <div className="filters" role="tablist" aria-label="Filter by year">
              {yearFilters.map((y) => (
                <button
                  key={String(y)}
                  className={`filter-chip ${yearFilter === y ? "active" : ""} ${
                    typeof y === "number" && MILESTONE_YEARS.has(y) ? "milestone" : ""
                  }`}
                  onClick={() => setYearFilter(y)}
                >
                  {y === "All" ? "All years" : y}
                </button>
              ))}
            </div>
          </div>

          {visible.length === 0 ? (
            <div className="empty">
              <p>Nothing for this year yet. Try another year, or contribute the first piece.</p>
              <button className="btn btn-primary" onClick={() => go("contribute")}>
                Contribute
              </button>
            </div>
          ) : (
            <div className="archive-grid">
              {visible.map((entry, i) => (
                <article
                  key={entry.id}
                  className="archive-card"
                  style={{ animationDelay: `${(i % 8) * 0.04}s` }}
                >
                  <button
                    type="button"
                    className="archive-card-hit"
                    onClick={() => openEntry(entry)}
                    aria-label={`Open ${entry.title}`}
                  >
                    <div className="thumb">
                      <PatternArt entry={entry} className="thumb-art" aspect="4 / 3" />
                    </div>
                    <h3>{entry.title}</h3>
                    <p className="meta">{entry.creators.join(", ")}</p>
                    <span className="year-tag">
                      {entry.year} · {entry.program}
                    </span>
                  </button>
                  <button
                    type="button"
                    className={`star-btn ${starred.has(entry.id) ? "on" : ""}`}
                    aria-label="Star"
                    onClick={(e) => toggleStar(entry.id, e)}
                  >
                    ★
                  </button>
                </article>
              ))}
            </div>
          )}

          <div className="gallery-cta">
            <p>Have work you&rsquo;re proud of? Add it to our archive!</p>
            <button className="btn btn-primary" onClick={() => go("contribute")}>
              Add your work
            </button>
          </div>
        </section>
      )}

      {view === "alumni" && (
        <section
          className="section alumni-page"
          style={{ paddingTop: "calc(var(--nav-h) + 2rem)" }}
        >
          <div className="section-head">
            <div>
              <p className="section-kicker">IxD graduating classes</p>
              <h2 className="section-title">Alumni</h2>
              <p className="section-sub">
                Graduates of the Interaction Design Program at California College of
                the Arts, by graduating class.
              </p>
            </div>
          </div>

          <div className="view-bar">
            <div className="filters" role="tablist" aria-label="Filter alumni by year">
              {alumniYearFilters.map((y) => (
                <button
                  key={String(y)}
                  className={`filter-chip ${alumniYear === y ? "active" : ""}`}
                  onClick={() => setAlumniYear(y)}
                >
                  {y === "All" ? "All years" : y}
                </button>
              ))}
            </div>
          </div>

          <div className="alumni-classes">
            {visibleAlumni.map((cohort) => (
              <article key={cohort.year} className="alumni-class" id={`alumni-${cohort.year}`}>
                <header className="alumni-class-head">
                  <div className="alumni-year">{cohort.year}</div>
                  <div>
                    <h3>{cohort.showTitle}</h3>
                    {cohort.showDetails && (
                      <p className="alumni-meta">{cohort.showDetails}</p>
                    )}
                    {cohort.venue && <p className="alumni-meta">{cohort.venue}</p>}
                    <p className="alumni-count">
                      {cohort.names.length > 0
                        ? `${cohort.names.length} graduates`
                        : "Names coming soon"}
                    </p>
                  </div>
                </header>
                {cohort.names.length > 0 ? (
                  <>
                    {cohort.names.some((n) => alumniProfiles[n]) && (
                      <ul className="alumni-profiles">
                        {cohort.names
                          .filter((n) => alumniProfiles[n])
                          .map((name) => {
                            const profile = alumniProfiles[name];
                            return (
                              <li key={`${cohort.year}-${name}`} className="alumni-profile">
                                <div className="alumni-photo-wrap">
                                  {profile.photo && (
                                    <img
                                      className="alumni-photo"
                                      src={profile.photo}
                                      alt={name}
                                    />
                                  )}
                                </div>
                                <div className="alumni-profile-body">
                                  <span className="alumni-name">{name}</span>
                                  <div className="alumni-links">
                                    {profile.linkedin && (
                                      <a
                                        className="alumni-icon"
                                        href={profile.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`${name} on LinkedIn`}
                                        title="LinkedIn"
                                      >
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                          <rect x="3" y="3" width="18" height="18" rx="3" />
                                          <path d="M8 10.5v5.5M8 7.6v.1M12 16v-5.5M12 13c0-1.6 1-2.5 2.2-2.5S16 11.4 16 13v3" />
                                        </svg>
                                      </a>
                                    )}
                                    {profile.website && (
                                      <a
                                        className="alumni-icon"
                                        href={profile.website}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`${name} portfolio website`}
                                        title="Portfolio"
                                      >
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                          <path d="M3 7.5A1.5 1.5 0 0 1 4.5 6h4.3l2 2.2h8.7A1.5 1.5 0 0 1 21 9.7v8.8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z" />
                                        </svg>
                                      </a>
                                    )}
                                  </div>
                                </div>
                              </li>
                            );
                          })}
                      </ul>
                    )}
                    <ul className="alumni-names">
                      {cohort.names
                        .filter((n) => !alumniProfiles[n])
                        .map((name) => (
                          <li key={`${cohort.year}-${name}`}>{name}</li>
                        ))}
                    </ul>
                  </>
                ) : (
                  <p className="alumni-meta">
                    Graduating class list will be added after the senior show. Know someone in
                    this cohort? Contribute their work in the archive.
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {view === "notes" && (
        <section
          className="section notes-page"
          style={{ paddingTop: "calc(var(--nav-h) + 2rem)" }}
        >
          <div className="notes-head">
            <p className="section-kicker">All things unsaid</p>
            <h2 className="section-title">Sticky Notes</h2>
            <p className="notes-sub">
              Thank you messages and the things we never got to say. Leave a note
              for a professor, a classmate, or a place that shaped you.
            </p>
          </div>

          <div className="notes-wall">
            {[...savedNotes, ...stickyNotes].map((note) => (
              <article
                key={note.id}
                className="sticky-note"
                style={
                  {
                    "--note": note.color,
                    "--rot": `${note.rot}deg`,
                  } as React.CSSProperties
                }
              >
                <p className="sticky-to">
                  <span>To</span> {note.to}
                </p>
                <p className="sticky-message">{note.message}</p>
                {note.from && <p className="sticky-from">from {note.from}</p>}
              </article>
            ))}
          </div>

          <form className="note-form" onSubmit={handleNote}>
            <div className="note-form-row">
              <label>
                To
                <input name="to" placeholder="Who is this for?" required />
              </label>
              <label>
                From (optional)
                <input name="from" placeholder="Your name, or leave blank" />
              </label>
            </div>
            <label>
              Your note
              <textarea
                name="message"
                rows={4}
                placeholder="Say the thing you never said."
                required
              />
            </label>
            <input
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="note-honeypot"
            />
            {noteStatus === "error" && (
              <p className="note-status">
                Something went wrong and your note wasn’t saved. Please try again.
              </p>
            )}
            {noteStatus === "wait" && (
              <p className="note-status">
                One moment, you can post another note in a few seconds.
              </p>
            )}
            <div className="note-form-foot">
              <div className="note-swatches" role="radiogroup" aria-label="Note color">
                {noteColors.map((c, i) => (
                  <label key={c.id} className="note-swatch" title={c.id}>
                    <input
                      type="radio"
                      name="color"
                      value={c.value}
                      defaultChecked={i === 0}
                    />
                    <span style={{ background: c.value }} />
                  </label>
                ))}
              </div>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={noteStatus === "saving"}
              >
                {noteStatus === "saving" ? "Sticking..." : "Stick it on the wall"}
              </button>
            </div>
          </form>
        </section>
      )}

      {view === "contribute" && (
        <section
          className="section contribute"
          style={{ paddingTop: "calc(var(--nav-h) + 2.5rem)" }}
        >
          <div className="contribute-layout">
            <div className="contribute-copy">
              <p className="section-kicker">Add to the IxD archive</p>
              <h2 className="section-title">What do you want to keep?</h2>
              <p className="section-sub">
                Student work, photographs, memories, stories, studio notes, and thesis.
                Anything that represents your experience in Interaction Design at CCA.
              </p>
              <ul>
                <li>Document work that might otherwise disappear when spaces change.</li>
                <li>Help someone in another year or track discover your perspective.</li>
                <li>Leave a trail for alumni and future IxD students to find each other.</li>
              </ul>

              <figure className="polaroid">
                <div className="polaroid-photo">
                  <img src="/works/studio-wall.jpg" alt="A student arranging sticky notes on a studio wall" />
                </div>
                <figcaption>studio wall</figcaption>
              </figure>
            </div>

            <div className="contribute-form">
              {submitted ? (
                <div className="form-success">
                  <div className="big" aria-hidden="true">
                    ★
                  </div>
                  <h3>Added to Interaction Through Us</h3>
                  <p>
                    Your contribution is in the gallery, filed by year. Star it, share
                    it, or keep adding.
                  </p>
                  <div className="hero-actions" style={{ justifyContent: "center" }}>
                    <button className="btn btn-primary" onClick={() => go("gallery")}>
                      See it in the gallery
                    </button>
                    <button
                      className="btn btn-ghost"
                      onClick={() => setSubmitted(false)}
                    >
                      Add another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleContribute}>
                  <div className="form-row">
                    <label htmlFor="title">Title</label>
                    <input id="title" name="title" required placeholder="e.g. Late Studio Light" />
                  </div>
                  <div className="form-row">
                    <label htmlFor="creators">Creator(s)</label>
                    <input
                      id="creators"
                      name="creators"
                      required
                      placeholder="Your name, or a team, comma separated"
                    />
                  </div>
                  <div className="form-grid">
                    <div className="form-row">
                      <label htmlFor="year">Year</label>
                      <input
                        id="year"
                        name="year"
                        type="number"
                        min={1907}
                        max={2100}
                        defaultValue={2026}
                      />
                    </div>
                    <div className="form-row">
                      <label htmlFor="kind">Type</label>
                      <select id="kind" name="kind" defaultValue="memory">
                        <option value="work">Student work</option>
                        <option value="memory">Memory</option>
                        <option value="photo">Photograph</option>
                        <option value="story">Story / note</option>
                        <option value="thesis">Senior thesis</option>
                        <option value="exhibition">Exhibition / studio</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <label htmlFor="program">Program</label>
                    <select id="program" name="program" defaultValue="IxD">
                      <option>IxD</option>
                      <option>IxD BFA</option>
                      <option>IxD MDes</option>
                      <option>Community</option>
                      <option>CCA</option>
                    </select>
                  </div>
                  <div className="form-row">
                    <label htmlFor="summary">What is this?</label>
                    <textarea
                      id="summary"
                      name="summary"
                      required
                      placeholder="A short description of the work, moment, or story."
                    />
                  </div>
                  <div className="form-row">
                    <label htmlFor="memory">A personal note (optional)</label>
                    <textarea
                      id="memory"
                      name="memory"
                      placeholder="Why does this matter to you? What should future IxD students know?"
                    />
                  </div>
                  <button className="btn btn-primary" type="submit" style={{ width: "100%" }}>
                    Contribute to Interaction Through Us
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      )}

      <footer className="site-footer">
        <div className="footer-brand">
          <img
            src="/cca-lettermark.png"
            alt="California College of the Arts"
            className="footer-logo"
          />
          <div>
            <strong>Interaction Through Us</strong> | CCA IxD Digital Archive
          </div>
        </div>
        <div>Shrushti · Telling Stories · Fall 2026</div>
      </footer>

      {selected && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-art">
              <PatternArt
                entry={selected}
                aspect="auto"
                className="h-lg"
                imageSrc={modalImage}
              />
            </div>
            <div className="modal-body">
              <button
                className="modal-close"
                aria-label="Close"
                onClick={() => setSelected(null)}
              >
                ×
              </button>
              <p className="section-kicker">
                {selected.kind} · {selected.year}
              </p>
              <h2>{selected.title}</h2>
              <p className="modal-creators">
                {selected.creators.join(", ")}
                {selected.advisors?.length
                  ? ` · With: ${selected.advisors.join(", ")}`
                  : ""}
              </p>
              <p>{selected.summary}</p>
              {selected.images && selected.images.length > 1 && (
                <div className="modal-gallery">
                  {selected.images.map((src) => (
                    <button
                      key={src}
                      type="button"
                      className={modalImage === src ? "active" : ""}
                      onClick={() => setModalImage(src)}
                      aria-label="View photo"
                    >
                      <img src={src} alt="" />
                    </button>
                  ))}
                </div>
              )}
              <div className="modal-tags">
                <span className="tag">{selected.program}</span>
                <button
                  className="tag"
                  style={{ cursor: "pointer", border: "none" }}
                  onClick={() => {
                    setSelected(null);
                    filterByYear(selected.year);
                  }}
                >
                  {selected.year}
                </button>
                {selected.tags.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
              {selected.memory && (
                <div className="modal-memory">“{selected.memory}”</div>
              )}
              <div style={{ marginTop: "1rem" }}>
                <button
                  className={`btn ${starred.has(selected.id) ? "btn-primary" : "btn-ghost"}`}
                  onClick={() => toggleStar(selected.id)}
                >
                  {starred.has(selected.id) ? "★ Starred" : "☆ Star this"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
