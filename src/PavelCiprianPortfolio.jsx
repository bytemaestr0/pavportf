import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Monitor,
  Server,
  SlidersHorizontal,
  Mail,
  Globe,
  Wrench,
  ArrowUpRight,
  Camera,
  Sun,
  Moon,
  Menu,
  X,
} from "lucide-react";

/**
 * Pavel Ciprian — Web Developer portfolio site
 * -------------------------------------------------
 * Single-file React component. Drop it into any React project
 * (Vite / CRA / Next "use client" page) and render <PavelCiprianPortfolio />.
 *
 * Replace the placeholder photo block (search "REPLACE WITH YOUR PHOTO")
 * with a real <img src="/your-photo.jpg" /> — the fade-to-transparent
 * effect will keep working automatically.
 *
 * Dark mode: a toggle lives in the floating nav (desktop) and inside the
 * mobile menu. The chosen theme is remembered in localStorage and falls
 * back to the visitor's OS-level preference on first visit. Language is
 * remembered in localStorage too, and falls back to "en" on first visit.
 *
 * Nav behavior: the floating nav slides up and out of view when the
 * visitor scrolls down, and slides back into view as soon as they
 * scroll up — a lightweight direction-aware show/hide, not a full
 * scroll-position lock.
 *
 * Mobile behavior: below 640px the floating nav collapses behind a single
 * menu button pinned to the top right. Tapping it reveals the exact same
 * nav (links / language / theme) as a dropdown panel. Tapping anywhere
 * outside that panel (i.e. anything that isn't a navbar button) closes
 * it back down to just the menu button.
 */

// ---------------------------------------------------------------------------
// Content / translations
// ---------------------------------------------------------------------------

const CONTENT = {
  en: {
    langLabel: "EN",
    nav: { approach: "Approach", services: "Services", contact: "Contact" },
    hero: {
      eyebrow: "Web Developer",
      roles: [
        "Web Developer",
        "Frontend Developer",
        "Backend Developer",
        "Full-Stack Developer",
        "Software Developer",
        "Programmer",
        "JavaScript Developer",
        "React Developer",
        "UI/UX Designer",
        "Web Designer",
        "Freelance Developer",
        "Website Builder",
        "App Developer",
        "Problem Solver",
        "Code Enthusiast",
      ],
      name: "Pavel Ciprian",
      tagline: "I design and build websites that work as hard as you do.",
    },
    intro: {
      short:
        "I work with small businesses and independent brands that need a clear, fast, easy‑to‑maintain presence online. From the first sketch to the everyday upkeep, I handle the technical side so you don't have to.",
      full:
        "I work with small businesses and independent brands that need a clear, fast, easy‑to‑maintain presence online. From the first sketch to the everyday upkeep, I handle the technical side so you don't have to. No jargon, no bloated dashboards — just a site that loads fast, looks right on every screen, and keeps working while you focus on running your business.",
    },
    approach: {
      eyebrow: "How it works",
      title: "A straightforward process",
      steps: [
        {
          n: "01",
          title: "Discover",
          text: "A short conversation about your business, your customers, and what the site needs to do.",
        },
        {
          n: "02",
          title: "Build",
          text: "Design and development happen together, with a working preview you can react to early.",
        },
        {
          n: "03",
          title: "Support",
          text: "Once it's live, hosting, updates and small changes are taken care of — quietly, in the background.",
        },
      ],
    },
    services: {
      eyebrow: "What I do",
      title: "Services",
      items: [
        {
          icon: "design",
          title: "Web Design",
          text: "Clean, custom interfaces built around how your customers actually use the web.",
        },
        {
          icon: "hosting",
          title: "Site Hosting",
          text: "Fast, reliable hosting so your site stays online when it matters most.",
        },
        {
          icon: "management",
          title: "Site Management",
          text: "Ongoing updates, backups and monitoring, handled quietly in the background.",
        },
        {
          icon: "email",
          title: "Email Service Management",
          text: "Professional email addresses, set up correctly and kept running.",
        },
        {
          icon: "domain",
          title: "Domain Providing",
          text: "Registration, renewal and DNS — sorted out and simplified.",
        },
        {
          icon: "maintenance",
          title: "Site Maintenance",
          text: "Regular check‑ups and security patches, fixed before they become problems.",
        },
      ],
    },
    footer: {
      eyebrow: "Get in touch",
      title: "Let's build something.",
      text: "Have a project in mind? Tell me about it.",
      cta: "Contact me",
      rights: "All rights reserved.",
    },
  },

  ro: {
    langLabel: "RO",
    nav: { approach: "Proces", services: "Servicii", contact: "Contact" },
    hero: {
      eyebrow: "Dezvoltator Web",
      roles: [
        "Dezvoltator Web",
        "Dezvoltator Frontend",
        "Dezvoltator Backend",
        "Dezvoltator Full-Stack",
        "Inginer Software",
        "Programator",
        "Dezvoltator JavaScript",
        "Dezvoltator React",
        "Designer UI/UX",
        "Designer Web",
        "Dezvoltator Freelance",
        "Constructor de Site‑uri",
        "Dezvoltator de Aplicații",
        "Rezolvator de Probleme",
        "Pasionat de Cod",
      ],
      name: "Pavel Ciprian",
      tagline: "Proiectez și construiesc site‑uri care muncesc la fel de mult ca tine.",
    },
    intro: {
      short:
        "Lucrez cu afaceri mici și branduri independente care au nevoie de o prezență online clară, rapidă și ușor de întreținut. De la prima schiță până la mentenanța zilnică, mă ocup eu de partea tehnică.",
      full:
        "Lucrez cu afaceri mici și branduri independente care au nevoie de o prezență online clară, rapidă și ușor de întreținut. De la prima schiță până la mentenanța zilnică, mă ocup eu de partea tehnică. Fără termeni tehnici complicați, fără panouri de control greoaie — doar un site care se încarcă rapid, arată bine pe orice ecran și funcționează în continuare, cât timp tu te concentrezi pe afacerea ta.",
    },
    approach: {
      eyebrow: "Cum lucrez",
      title: "Un proces simplu",
      steps: [
        {
          n: "01",
          title: "Discuție",
          text: "O discuție scurtă despre afacerea ta, clienții tăi și ce trebuie să facă site‑ul.",
        },
        {
          n: "02",
          title: "Construcție",
          text: "Design și dezvoltare în paralel, cu o versiune funcțională la care poți reacționa din timp.",
        },
        {
          n: "03",
          title: "Suport",
          text: "După lansare, găzduirea, actualizările și micile modificări sunt rezolvate discret, în fundal.",
        },
      ],
    },
    services: {
      eyebrow: "Ce fac",
      title: "Servicii",
      items: [
        {
          icon: "design",
          title: "Design Web",
          text: "Interfețe curate și personalizate, gândite după cum clienții tăi folosesc de fapt internetul.",
        },
        {
          icon: "hosting",
          title: "Găzduire Site",
          text: "Găzduire rapidă și stabilă, ca site‑ul tău să fie online exact când contează.",
        },
        {
          icon: "management",
          title: "Administrare Site",
          text: "Actualizări, backup‑uri și monitorizare continuă, discret, în fundal.",
        },
        {
          icon: "email",
          title: "Administrare Email",
          text: "Adrese de email profesionale, configurate corect și menținute funcționale.",
        },
        {
          icon: "domain",
          title: "Furnizare Domeniu",
          text: "Înregistrare, reînnoire și configurare DNS — simplificate.",
        },
        {
          icon: "maintenance",
          title: "Mentenanță Site",
          text: "Verificări periodice și actualizări de securitate, rezolvate înainte să devină probleme.",
        },
      ],
    },
    footer: {
      eyebrow: "Hai să vorbim",
      title: "Hai să construim ceva.",
      text: "Ai un proiect în minte? Povestește‑mi despre el.",
      cta: "Contactează‑mă",
      rights: "Toate drepturile rezervate.",
    },
  },

  ru: {
    langLabel: "RU",
    nav: { approach: "Процесс", services: "Услуги", contact: "Контакты" },
    hero: {
      eyebrow: "Веб‑разработчик",
      roles: [
        "Веб‑разработчик",
        "Frontend‑разработчик",
        "Backend‑разработчик",
        "Full‑Stack разработчик",
        "Программист",
        "Разработчик ПО",
        "JavaScript‑разработчик",
        "React‑разработчик",
        "UI/UX дизайнер",
        "Веб‑дизайнер",
        "Фриланс‑разработчик",
        "Создатель сайтов",
        "Разработчик приложений",
        "Решатель задач",
        "Энтузиаст кода",
      ],
      name: "Pavel Ciprian",
      tagline: "Я проектирую и создаю сайты, которые работают так же усердно, как и вы.",
    },
    intro: {
      short:
        "Я работаю с малым бизнесом и независимыми брендами, которым нужно понятное, быстрое и простое в обслуживании присутствие в интернете. От первого наброска до ежедневной поддержки — техническую часть я беру на себя.",
      full:
        "Я работаю с малым бизнесом и независимыми брендами, которым нужно понятное, быстрое и простое в обслуживании присутствие в интернете. От первого наброска до ежедневной поддержки — техническую часть я беру на себя. Никакого лишнего жаргона и перегруженных панелей управления — только сайт, который быстро загружается, хорошо выглядит на любом экране и продолжает работать, пока вы занимаетесь своим делом.",
    },
    approach: {
      eyebrow: "Как это работает",
      title: "Простой процесс",
      steps: [
        {
          n: "01",
          title: "Обсуждение",
          text: "Короткий разговор о вашем бизнесе, ваших клиентах и задачах будущего сайта.",
        },
        {
          n: "02",
          title: "Разработка",
          text: "Дизайн и разработка идут параллельно, с рабочей версией, на которую можно отреагировать заранее.",
        },
        {
          n: "03",
          title: "Поддержка",
          text: "После запуска хостинг, обновления и мелкие правки решаются незаметно, в фоновом режиме.",
        },
      ],
    },
    services: {
      eyebrow: "Чем я занимаюсь",
      title: "Услуги",
      items: [
        {
          icon: "design",
          title: "Веб‑дизайн",
          text: "Чистые, индивидуальные интерфейсы, созданные с учётом того, как клиенты реально используют интернет.",
        },
        {
          icon: "hosting",
          title: "Хостинг сайта",
          text: "Быстрый и надёжный хостинг, чтобы сайт был доступен именно тогда, когда это важно.",
        },
        {
          icon: "management",
          title: "Управление сайтом",
          text: "Постоянные обновления, резервное копирование и мониторинг — незаметно, в фоновом режиме.",
        },
        {
          icon: "email",
          title: "Управление почтой",
          text: "Профессиональные почтовые адреса, правильно настроенные и поддерживаемые в рабочем состоянии.",
        },
        {
          icon: "domain",
          title: "Предоставление домена",
          text: "Регистрация, продление и настройка DNS — просто и понятно.",
        },
        {
          icon: "maintenance",
          title: "Обслуживание сайта",
          text: "Регулярные проверки и обновления безопасности — до того, как это станет проблемой.",
        },
      ],
    },
    footer: {
      eyebrow: "На связи",
      title: "Давайте создадим что‑то вместе.",
      text: "Есть идея проекта? Расскажите о ней.",
      cta: "Связаться со мной",
      rights: "Все права защищены.",
    },
  },
};

const ICONS = {
  design: Monitor,
  hosting: Server,
  management: SlidersHorizontal,
  email: Mail,
  domain: Globe,
  maintenance: Wrench,
};

const LANGS = ["en", "ro", "ru"];
const THEME_KEY = "pc-theme";
const LANG_KEY = "pc-lang";

// ---------------------------------------------------------------------------
// Small helper: reveal-on-scroll wrapper (IntersectionObserver, no deps)
// ---------------------------------------------------------------------------

function Reveal({ as: Tag = "div", className = "", delay = 0, children, ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`pc-reveal ${visible ? "pc-reveal--visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// ---------------------------------------------------------------------------
// Typewriter role text: types out each phrase in `texts` one character at a
// time (with a trailing "_" cursor that sits right after the last typed
// character), holds the finished phrase for a beat, then deletes it
// character by character before moving on to the next phrase — looping
// forever. Restarts cleanly whenever the `texts` array itself changes
// (e.g. on language switch).
// ---------------------------------------------------------------------------

function TypingRole({
  texts,
  typingSpeed = 65,
  deletingSpeed = 35,
  pauseTime = 1000,
  className = "",
}) {
  const [textIndex, setTextIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [phase, setPhase] = useState("typing"); // "typing" | "pausing" | "deleting"

  // Reset the whole cycle whenever the phrase list changes (language switch).
  useEffect(() => {
    setTextIndex(0);
    setDisplayed("");
    setPhase("typing");
  }, [texts]);

  useEffect(() => {
    if (!texts || texts.length === 0) return undefined;
    const current = texts[textIndex % texts.length];
    let timeout;

    if (phase === "typing") {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => {
          setDisplayed(current.slice(0, displayed.length + 1));
        }, typingSpeed);
      } else {
        timeout = setTimeout(() => setPhase("pausing"), pauseTime);
      }
    } else if (phase === "pausing") {
      timeout = setTimeout(() => setPhase("deleting"), 0);
    } else if (phase === "deleting") {
      if (displayed.length > 0) {
        timeout = setTimeout(() => {
          setDisplayed(current.slice(0, displayed.length - 1));
        }, deletingSpeed);
      } else {
        timeout = setTimeout(() => {
          setTextIndex((i) => (i + 1) % texts.length);
          setPhase("typing");
        }, 250);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayed, phase, textIndex, texts, typingSpeed, deletingSpeed, pauseTime]);

  return (
    <span className={`pc-typing ${className}`}>
      <span className="pc-typing__text">{displayed}</span>
      <span className="pc-typing__cursor" aria-hidden="true">
        _
      </span>
    </span>
  );
}

// ---------------------------------------------------------------------------
// Scroll direction hook.
//
// Tracks whether the page has been scrolled past a small threshold and
// which direction the visitor most recently scrolled. Small jitters
// (sub-pixel wheel/touch events) are ignored via a minimum delta, and the
// nav is always forced visible near the very top of the page so it never
// hides before there's anything to scroll past.
// ---------------------------------------------------------------------------

function useScrollDirection({ threshold = 80, minDelta = 6 } = {}) {
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;

    let ticking = false;

    const update = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastY.current;

      if (currentY < threshold) {
        setHidden(false);
      } else if (delta > minDelta) {
        setHidden(true);
      } else if (delta < -minDelta) {
        setHidden(false);
      }

      lastY.current = currentY;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold, minDelta]);

  return hidden;
}

// ---------------------------------------------------------------------------
// Floating navigation.
//
// Three independent floating "islands", centered in a row and pinned to
// the top of the viewport:
//   1. Section links   (approach / services / contact)
//   2. Language switch  (en / ro / ru)
//   3. Theme toggle     (light / dark)
//
// Each island is a fully rounded capsule (pc-nav__pill). The interactive
// buttons living inside a capsule use a visibly smaller border-radius, so
// the outer island always reads as "rounder" than the controls inside it.
// Every button also picks up a soft background the moment it's hovered.
//
// The whole row also slides up out of view on scroll-down and slides
// back down into view on scroll-up (see useScrollDirection above), via
// the "pc-nav--hidden" class applied to #pc-floating-nav.
//
// On mobile (<=640px) this same row is hidden behind a single menu
// button pinned to the top right. Tapping the button reveals the row as
// a dropdown panel (pc-nav--mobile-open); tapping anywhere outside the
// panel — a transparent overlay covering the rest of the page — closes
// it again. Buttons inside the panel keep working normally and don't
// close the menu themselves.
// ---------------------------------------------------------------------------

function FloatingNav({ lang, setLang, t, dark, setDark, hidden, mobileOpen, setMobileOpen }) {
  const scrollTo = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const links = [
    { id: "approach", label: t.nav.approach },
    { id: "services", label: t.nav.services },
    { id: "contact", label: t.nav.contact },
  ];

  return (
    <>
      {mobileOpen && (
        <div
          id="pc-nav-overlay"
          className="pc-nav__overlay"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      <button
        type="button"
        id="pc-nav-toggle"
        className="pc-nav__toggle"
        onClick={() => setMobileOpen((v) => !v)}
        aria-label={mobileOpen ? "Close menu" : "Open menu"}
        aria-expanded={mobileOpen}
      >
        {mobileOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      <div
        id="pc-floating-nav"
        className={`pc-nav${hidden ? " pc-nav--hidden" : ""}${mobileOpen ? " pc-nav--mobile-open" : ""}`}
      >
        <nav className="pc-nav__pill pc-nav__links" aria-label="Primary">
          {links.map((l) => (
            <button key={l.id} onClick={() => scrollTo(l.id)}>
              {l.label}
            </button>
          ))}
        </nav>

        <div className="pc-nav__pill pc-nav__lang" role="group" aria-label="Language">
          {LANGS.map((code) => (
            <button
              key={code}
              className={code === lang ? "is-active" : ""}
              onClick={() => setLang(code)}
              aria-pressed={code === lang}
            >
              {code.toUpperCase()}
            </button>
          ))}
        </div>

        <button
          className="pc-nav__pill pc-nav__theme"
          onClick={() => setDark((v) => !v)}
          aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          aria-pressed={dark}
          title={dark ? "Switch to light mode" : "Switch to dark mode"}
        >
          {dark ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </>
  );
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

export default function PavelCiprianPortfolio() {
  const [lang, setLang] = useState(() => {
    if (typeof window === "undefined") return "en";
    try {
      const saved = window.localStorage.getItem(LANG_KEY);
      if (saved && LANGS.includes(saved)) return saved;
    } catch (e) {
      // localStorage unavailable (e.g. private browsing) — fall through
    }
    return "en";
  });

  const [dark, setDark] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      const saved = window.localStorage.getItem(THEME_KEY);
      if (saved === "dark") return true;
      if (saved === "light") return false;
    } catch (e) {
      // localStorage unavailable (e.g. private browsing) — fall through
    }
    return (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    );
  });

  const [mobileOpen, setMobileOpen] = useState(false);

  const navHidden = useScrollDirection({ threshold: 80, minDelta: 6 });

  // Forces the photo's height to match the height of the text column
  // (eyebrow + name + tagline + intro) so the photo always ends exactly
  // where the intro paragraph ends. Re-measures on resize, font load,
  // and whenever the text content changes (e.g. language switch).
  const heroTextRef = useRef(null);
  const [photoHeight, setPhotoHeight] = useState(null);

  useEffect(() => {
    const el = heroTextRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    const measure = () => setPhotoHeight(el.offsetHeight);
    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
    } catch (e) {
      // ignore write failures
    }
    // Keep the page background correct even during overscroll/bounce,
    // where the browser paints past the .pc-site element.
    document.documentElement.style.background = dark ? "#0B0C10" : "#F3F4F6";
    document.body.style.background = dark ? "#0B0C10" : "#F3F4F6";
  }, [dark]);

  useEffect(() => {
    try {
      window.localStorage.setItem(LANG_KEY, lang);
    } catch (e) {
      // ignore write failures
    }
  }, [lang]);

  const t = CONTENT[lang];

  return (
    <div className={`pc-site ${dark ? "pc-site--dark" : ""}`} id="top">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap');

        html, body, #root {
          margin: 0;
          padding: 0;
          width: 100%;
          min-height: 100%;
          background: #F3F4F6;
        }

        .pc-site {
          --bg: #F3F4F6;
          --bg-rgb: 243, 244, 246;
          --bg-soft: #EAEBF1;
          --ink: #12131A;
          --ink-soft: #5A5C66;
          --accent: #3552F0;
          --accent-soft: #E8ECFF;
          --line: #DCDEE6;
          --card: #FFFFFF;
          --nav-pill-bg: rgba(255, 255, 255, 0.6);
          --nav-pill-border: rgba(220, 222, 230, 0.8);
          --nav-hover-bg: rgba(18, 19, 26, 0.1);
          --sheet-bg: rgba(255, 255, 255, 0.92);
          --footer-bg: #12131A;
          --footer-text: rgba(255, 255, 255, 0.65);
          --radius-lg: 20px;
          --radius-md: 14px;
          --radius-sm: 10px;
          --font-display: 'Space Grotesk', sans-serif;
          --font-body: 'Inter', sans-serif;
          --font-mono: 'JetBrains Mono', monospace;
          background: var(--bg);
          color: var(--ink);
          font-family: var(--font-body);
          position: relative;
          overflow-x: hidden;
          min-height: 100vh;
          transition: background 0.4s ease, color 0.4s ease;
        }

        .pc-site--dark {
          --bg: #0B0C10;
          --bg-rgb: 11, 12, 16;
          --bg-soft: #15161D;
          --ink: #F3F4F6;
          --ink-soft: #9B9EAA;
          --accent: #6C86FF;
          --accent-soft: rgba(108, 134, 255, 0.16);
          --line: #23252E;
          --card: #14151C;
          --nav-pill-bg: rgba(20, 21, 28, 0.65);
          --nav-pill-border: rgba(255, 255, 255, 0.1);
          --nav-hover-bg: rgba(255, 255, 255, 0.14);
          --sheet-bg: rgba(18, 19, 26, 0.92);
          --footer-bg: #000000;
          --footer-text: rgba(255, 255, 255, 0.6);
        }

        .pc-site *, .pc-site *::before, .pc-site *::after {
          box-sizing: border-box;
        }

        .pc-site a, .pc-site button {
          font-family: inherit;
          color: inherit;
        }

        .pc-site button {
          cursor: pointer;
        }

        /* Ambient background dot-grid, reinforcing the "grid" / blueprint idea */
        .pc-bg-grid {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          background-image: radial-gradient(circle, var(--line) 1px, transparent 1px);
          background-size: 28px 28px;
          opacity: 0.55;
          transition: background-image 0.4s ease;
        }

        .pc-site > *:not(.pc-bg-grid) {
          position: relative;
          z-index: 1;
        }

        /* ---------------- Floating nav ----------------
           Three independent floating islands (links / language / theme),
           centered as a row.

           IMPORTANT — position is pinned via #pc-floating-nav (an ID
           selector), not the .pc-nav class. An ID's specificity can't be
           out-ranked by any class-based rule elsewhere in this file (e.g.
           ".pc-site > *:not(.pc-bg-grid)"), so "position: fixed" here can
           never be silently overridden again. Paired with !important as a
           second safety net.

           The row slides up and out of view on scroll-down, and slides
           back down on scroll-up, via the .pc-nav--hidden modifier below
           (see the useScrollDirection hook in the JS for the logic).

           Every island is exactly the same height, and the buttons inside
           a capsule stretch to fill that height edge-to-edge, so there is
           no dead strip inside the visible pill where a pointer cursor
           fails to appear. */
        #pc-floating-nav {
          position: fixed !important;
          top: 20px !important;
          left: 0;
          right: 0;
          z-index: 999;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 40px;
          padding: 0 20px;
          pointer-events: none;
          transform: translateY(0);
          opacity: 1;
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1),
                      opacity 0.3s ease;
        }

        #pc-floating-nav.pc-nav--hidden {
          transform: translateY(-55px);

          pointer-events: none;
        }

        #pc-floating-nav.pc-nav--hidden .pc-nav__pill {
          pointer-events: none;
        }

        .pc-nav__pill {
          height: 40px;
          background: var(--nav-pill-bg);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border: 1px solid var(--nav-pill-border);
          border-radius: 999px;
          padding: 4px;
          display: flex;
          align-items: stretch;
          gap: 6px;
          box-shadow: 0 8px 24px rgba(18, 19, 26, 0.06);
          transition: background 0.4s ease, border-color 0.4s ease;
          white-space: nowrap;
          flex-shrink: 0;
          cursor: pointer;
          pointer-events: auto;
        }

        /* Buttons inside a capsule stretch to fill it top-to-bottom and
           use a noticeably smaller border-radius than the 999px capsule
           around them, so the island always reads rounder than the
           controls inside it. Background appears the instant a button
           (or the sliver of capsule right around it) is hovered. */
        .pc-nav__links button,
        .pc-nav__lang button {
          background: transparent;
          border: none;
          cursor: pointer;
          font-family: var(--font-mono);
          font-size: 12px;
          letter-spacing: 0.02em;
          padding: 0 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50px;
          color: var(--ink-soft);
          transition: color 0.2s ease, background 0.2s ease;
          white-space: nowrap;
          box-sizing: border-box;
        }

        /* Fixed widths so the pills never resize when the language
           changes — "Services" / "Servicii" / "Услуги" all sit inside
           the same box, just centered. Sized to comfortably fit the
           longest label across en/ro/ru. */
        .pc-nav__links button {
          width: 90px;
        }

        .pc-nav__lang button {
          width: 40px;
        }

        .pc-nav__links button:hover {
          color: var(--ink);
          background: var(--nav-hover-bg);
        }

        .pc-nav__lang button:hover:not(.is-active) {
          color: var(--ink);
          background: var(--nav-hover-bg);
        }

        .pc-nav__lang button.is-active {
          color: #fff;
          background: var(--accent);
        }

        /* The theme toggle has no nested button — it IS the island — so
           it matches the same 46px capsule size and keeps the full
           999px radius, plus a hover background and a little spin. */
        .pc-nav__theme {
          width: 46px;
          height: 46px;
          padding: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 999px;
          color: var(--ink-soft);
          cursor: pointer;
          transition: color 0.2s ease, background 0.2s ease, transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .pc-nav__theme:hover {
          color: var(--ink);
          background: var(--nav-hover-bg);
          transform: rotate(-14deg);
        }

        /* ---------------- Mobile menu toggle ----------------
           Hidden entirely on desktop. On mobile, this is the only thing
           pinned to the top of the screen at all times.

           IMPORTANT — like #pc-floating-nav above, this button and the
           overlay below are direct children of .pc-site, which matches
           ".pc-site > *:not(.pc-bg-grid)" (specificity 0,2,0 — two
           classes, since :not() counts the specificity of its argument).
           A single-class rule like ".pc-nav__toggle { position: fixed }"
           (specificity 0,1,0) loses to that regardless of source order,
           so the button would fall back to position: relative and
           scroll away with the page. Pinning both via #id selectors
           (plus !important as a second safety net) makes sure "fixed"
           always wins, exactly like the #pc-floating-nav fix above. */
        #pc-nav-toggle {
          display: none;
        }

        /* Transparent full-screen layer shown only while the mobile menu
           is open. It sits beneath the toggle button and the nav panel,
           so tapping anywhere else on the page (i.e. "anything besides a
           navbar button") closes the menu back down. */
        #pc-nav-overlay {
          display: none;
        }

        /* ---------------- Hero ---------------- */
        .pc-hero {
          padding: 110px 20px 0;
          max-width: 1180px;
          margin: 0 auto;
        }

        .pc-hero__row {
          display: flex;
          align-items: flex-start;
          gap: 48px;
        }

        .pc-hero__text {
          flex: 1 1 auto;
          min-width: 0;
        }

        /* Narrower than before, and given no aspect-ratio of its own —
           its height is set inline (via JS, measuring .pc-hero__text) so
           it always ends exactly where the intro paragraph ends. */
        .pc-photo {
          position: relative;
          flex: 0 0 34%;
          width: 34%;
          min-height: 260px;
          border-radius: var(--radius-lg);
          overflow: hidden;
          background:
            radial-gradient(circle at 8px 8px, rgba(255,255,255,0.12) 1px, transparent 1px) 0 0/24px 24px,
            linear-gradient(135deg, #12131A 0%, #202449 45%, var(--accent) 100%);
          animation: pc-photo-in 1s cubic-bezier(0.22, 1, 0.36, 1) both;
          transition: height 0.3s ease;
        }

        @keyframes pc-photo-in {
          from { opacity: 0; transform: scale(1.03); }
          to { opacity: 1; transform: scale(1); }
        }

        /* REPLACE WITH YOUR PHOTO:
           swap this placeholder <div> for <img src="/your-photo.jpg" alt="Pavel Ciprian" />
           inside .pc-photo — the fade overlay below will keep working unchanged. */
        /* Your photo: object-fit cover fills the fixed-size .pc-photo box
           (which already has overflow:hidden + border-radius above) without
           distorting the image, no matter its original aspect ratio. */
        .pc-photo__img {
          position: absolute;
          top: 0;
          left: 50%;
          /* Height always matches the box exactly; width scales to keep
             the photo's natural proportions. If that width ends up wider
             than the box, translateX(-50%) keeps it centered so the
             overflow is trimmed evenly off the left and right — never
             favoring one side. */
          height: 100%;
          width: auto;
          max-width: none;
          transform: translateX(-50%);
          display: block;
        }

        .pc-photo__placeholder {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
          color: rgba(255, 255, 255, 0.55);
        }

        .pc-photo__placeholder span {
          font-family: var(--font-mono);
          font-size: 12px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        /* the gradient-transparency effect: fully visible at top, dissolves
           into the page background toward the bottom of the (forced-height)
           photo, so it always fades out right around where the intro ends */
        .pc-photo__fade {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, rgba(243,244,246,0) 55%, var(--bg) 98%);
          pointer-events: none;
          transition: background 0.4s ease;
        }

        .pc-eyebrow {
          font-family: var(--font-mono);
          font-size: 12px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.75);
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin: 0 0 14px;
        }

        .pc-eyebrow::before {
          content: '';
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #fff;
        }

        .pc-typing {
          display: inline-flex;
          align-items: baseline;
        }

        .pc-typing__cursor {
          margin-left: 2px;
          animation: pc-cursor-blink 1s step-end infinite;
        }

        @keyframes pc-cursor-blink {
          0%, 49% {
            opacity: 1;
          }
          50%, 100% {
            opacity: 0;
          }
        }

        .pc-hero__name {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: clamp(34px, 6vw, 68px);
          line-height: 1.02;
          color: var(--ink);
          margin: 0;
          letter-spacing: -0.01em;
        }

        .pc-hero__tagline {
          max-width: 640px;
          margin: 22px 0 0;
          font-size: clamp(16px, 2.2vw, 20px);
          line-height: 1.5;
          color: var(--ink-soft);
        }

        .pc-intro {
          max-width: 640px;
          margin: 18px 0 0;
          font-size: clamp(15px, 1.8vw, 18px);
          line-height: 1.65;
          color: var(--ink-soft);
        }

        /* Two intro variants, only one shown at a time: the fuller text
           reads fine in the wide desktop column, but on mobile — where
           it's overlaid on the photo as a card — the shorter original
           keeps the card compact. Toggled below in the mobile media
           query. */
        .pc-intro--full {
          display: block;
        }

        .pc-intro--short {
          display: none;
        }

        /* ---------------- Section shell ---------------- */
        .pc-section {
          max-width: 1180px;
          margin: 0 auto;
          padding: 96px 20px;
        }

        .pc-section__head {
          text-align: center;
          margin-bottom: 52px;
        }

        .pc-eyebrow--dark {
          color: var(--accent);
        }

        .pc-eyebrow--dark::before {
          background: var(--accent);
        }

        .pc-section__title {
          font-family: var(--font-display);
          font-weight: 600;
          font-size: clamp(26px, 4vw, 40px);
          margin: 10px 0 0;
          letter-spacing: -0.01em;
        }

        /* ---------------- Reveal-on-scroll base ---------------- */
        .pc-reveal {
          opacity: 0;
          transform: translateY(22px);
          transition: opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1), transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .pc-reveal--visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* ---------------- Approach ---------------- */
        .pc-steps {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .pc-step {
          background: var(--card);
          border: 1px solid var(--line);
          border-radius: var(--radius-md);
          padding: 28px 24px;
          transition: background 0.4s ease, border-color 0.4s ease;
        }

        .pc-step__n {
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--accent);
          letter-spacing: 0.06em;
        }

        .pc-step h3 {
          font-family: var(--font-display);
          font-size: 19px;
          font-weight: 600;
          margin: 14px 0 8px;
        }

        .pc-step p {
          margin: 0;
          font-size: 14.5px;
          line-height: 1.6;
          color: var(--ink-soft);
        }

        /* ---------------- Services ---------------- */
        .pc-cards {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }

        .pc-card {
          background: var(--card);
          border: 1px solid var(--line);
          border-radius: var(--radius-md);
          padding: 28px 24px;
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, box-shadow 0.3s ease, background 0.4s ease;
        }

        .pc-card:hover {
          transform: translateY(-6px);
          border-color: var(--accent);
          box-shadow: 0 16px 32px rgba(53, 82, 240, 0.12);
        }

        .pc-card__icon {
          width: 42px;
          height: 42px;
          border-radius: 11px;
          background: var(--accent-soft);
          color: var(--accent);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 18px;
          transition: background 0.3s ease, color 0.3s ease;
        }

        .pc-card:hover .pc-card__icon {
          background: var(--accent);
          color: #fff;
        }

        .pc-card h3 {
          font-family: var(--font-display);
          font-size: 18px;
          font-weight: 600;
          margin: 0 0 8px;
        }

        .pc-card p {
          margin: 0;
          font-size: 14.5px;
          line-height: 1.6;
          color: var(--ink-soft);
        }

        /* ---------------- Footer / contact ---------------- */
        .pc-footer {
          max-width: 1180px;
          margin: 0 auto;
          padding: 40px 20px 60px;
          padding-bottom: 0px;
          padding-top:0px;
          top:-30px;
        }

        .pc-footer__card {
          background: var(--footer-bg);
          border-radius: var(--radius-lg);
          padding: 64px 40px;
          text-align: center;
          position: relative;
          overflow: hidden;
          transition: background 0.4s ease;
        }

        .pc-footer__card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px);
          background-size: 22px 22px;
          opacity: 0.5;
        }

        .pc-footer__card > * {
          position: relative;
        }

        .pc-footer__eyebrow {
          color: rgba(255,255,255,0.55);
        }

        .pc-footer__eyebrow::before {
          background: var(--accent);
        }

        .pc-footer__title {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: clamp(26px, 4.5vw, 42px);
          color: #fff;
          margin: 10px 0 12px;
        }

        .pc-footer__text {
          color: var(--footer-text);
          font-size: 15px;
          margin: 0 0 30px;
        }

        .pc-footer__cta {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: var(--accent);
          color: #fff;
          border: none;
          padding: 14px 26px;
          border-radius: 999px;
          font-size: 14px;
          font-weight: 600;
          transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), background 0.25s ease;
        }

        .pc-footer__cta:hover {
          transform: translateY(-3px);
          background: #2c46d6;
        }

        .pc-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 28px;
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--ink-soft);
        }

        /* ---------------- Focus states (accessibility) ---------------- */
        .pc-site button:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 2px;
        }

        /* ---------------- Reduced motion ---------------- */
        @media (prefers-reduced-motion: reduce) {
          .pc-site *, .pc-site *::before, .pc-site *::after {
            animation-duration: 0.001ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.001ms !important;
            scroll-behavior: auto !important;
          }

          #pc-floating-nav.pc-nav--hidden {
            transform: translateY(0);
            opacity: 1;
          }
        }

        /* ---------------- Mobile ---------------- */
        @media (max-width: 780px) {
          .pc-steps, .pc-cards {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          /* The menu button becomes the only fixed element visible by
             default; it sits above both the overlay and the collapsed
             nav panel. Pinned via #id + !important — see the comment
             above #pc-nav-toggle for why a plain class isn't enough. */
          #pc-nav-toggle {
            display: flex !important;
            align-items: center;
            justify-content: center;
            position: fixed !important;
            top: 14px !important;
            right: 14px;
            width: 42px;
            height: 42px;
            z-index: 1001;
            background: var(--nav-pill-bg);
            backdrop-filter: blur(14px);
            -webkit-backdrop-filter: blur(14px);
            border: 1px solid var(--nav-pill-border);
            border-radius: 999px;
            box-shadow: 0 8px 24px rgba(18, 19, 26, 0.06);
            color: var(--ink-soft);
            transition: color 0.2s ease, background 0.2s ease, transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
          }

          #pc-nav-toggle:hover {
            color: var(--ink);
            background: var(--nav-hover-bg);
          }

          /* Transparent tap-catcher covering the rest of the page while
             the mobile menu is open. Also pinned via #id + !important. */
          #pc-nav-overlay {
            display: block !important;
            position: fixed !important;
            inset: 0;
            z-index: 998;
            background: transparent;
          }

          /* The nav panel itself: a single wide card spanning almost the
             full width of the screen (wide, not tall) rather than a
             narrow stack. Collapsed and non-interactive by default,
             dropping in from the top once pc-nav--mobile-open is
             applied. The three "islands" lose their own pill background
             here and become plain rows inside this one card, separated
             by hairline dividers, each row laid out horizontally so
             height stays compact. */
          #pc-floating-nav {
            top: 14px !important;
            left: 24px;
            right: 24px;
            flex-direction: column;
            align-items: stretch;
            justify-content: flex-start;
            gap: 0;
            width: auto;
            padding: 0px 0 8px;
            background: var(--sheet-bg);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid var(--nav-pill-border);
            border-radius: var(--radius-lg);
            box-shadow: 0 20px 50px rgba(18, 19, 26, 0.18);
            opacity: 0;
            transform: translateY(-12px) scale(0.98);
            transform-origin: top center;
            pointer-events: none;
            z-index: 1000;
            transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
                        opacity 0.25s ease;
          }

          #pc-floating-nav.pc-nav--mobile-open {
            opacity: 1;
            transform: translateY(0) scale(1);
          }

          #pc-floating-nav.pc-nav--mobile-open .pc-nav__pill {
            pointer-events: auto;
          }

          /* On mobile the scroll-hide behavior is superseded by the
             open/closed menu state, so it never fights with it. */
          #pc-floating-nav.pc-nav--hidden {
            transform: translateY(-12px) scale(0.98);
          }

          #pc-floating-nav.pc-nav--hidden.pc-nav--mobile-open {
            transform: translateY(0) scale(1);
          }

          /* Rows: no more individual capsule background/border/shadow —
             the single card above supplies all of that. Each row is
             wide and short, with a hairline divider between rows
             instead of a gap, so the whole panel reads as one wide
             sheet, not three stacked stadiums. */
          .pc-nav__pill {
            width: 100%;
            height: auto;
            background: none;
            border: none;
            box-shadow: none;
            border-radius: 0;
            padding: 6px 10px;
            gap: 4px;
          }

          .pc-nav__links,
          .pc-nav__lang {
            border-bottom: 1px solid var(--line);
          }

          .pc-nav__links {
            flex-direction: row;
          }

          .pc-nav__links button {
            width: auto;
            flex: 1;
            height: 40px;
          }

          .pc-nav__lang {
            justify-content: center;
          }

          .pc-nav__lang button {
            flex: 1;
            width: auto;
            height: 36px;
          }

          .pc-nav__theme {
            width: 100%;
            height: 40px;
            border-radius: var(--radius-sm);
            flex-direction: row;
            gap: 8px;
          }

          .pc-hero {
            padding-top: 90px;
          }

          .pc-hero__row {
            display: flex;
            flex-direction: column;
            align-items: stretch;
            gap: 0;
            /* Shared distance used below: shortens the photo by this much
               and shifts the copy card up by the same amount, so tweaking
               one number keeps both changes in sync. */
            --pc-shorten: 40px;
          }

          /* .pc-hero__text has no box of its own here — it "disappears"
             so its children (eyebrow, name, copy) become direct flex
             items of .pc-hero__row, sitting alongside .pc-photo. That's
             what lets us re-order eyebrow/name/photo/copy independently
             below, instead of copy being stuck in the flow right after
             the name. */
          .pc-hero__text {
            display: contents;
          }

          .pc-eyebrow {
            order: 1;
          }

          .pc-hero__name {
            order: 2;
            margin-bottom: 24px;
          }

          /* Side-by-side height-matching only makes sense with two
             columns; below the breakpoint the photo goes back to owning
             its own proportions instead of matching text height.
             margin-bottom pulls the next item (the copy card) up over
             the bottom --pc-shorten worth of the photo, so the photo
             effectively reads as shorter without touching its own
             aspect-ratio. */
          .pc-photo {
            order: 3;
            flex: 0 0 auto;
            width: 100%;
            height: auto !important;
            aspect-ratio: 4 / 5;
            border-radius: var(--radius-md);
            margin-bottom: calc(-1 * var(--pc-shorten));
          }

          /* The tagline + intro become a card that slides up over the
             bottom of the photo. -18% is a percentage of width (the
             basis percentages always use, even for margin-top), which
             on a 4/5-ratio box works out to roughly the last 22% of its
             height — so the card only claims the very bottom of the
             photo, well past where .pc-photo__fade starts dissolving.
             The extra "- var(--pc-shorten)" shifts it up that same fixed
             distance again, to match the photo's shortened height.
             Because it's a later flex item (order: 4) it paints above
             the photo automatically. Its background is a soft
             transparency gradient (not a solid fill) so it visually
             blends into the photo's own fade instead of reading as a
             hard-edged card. */
          .pc-hero__copy {
            order: 4;
            position: relative;
            z-index: 2;
            margin-top: calc(-18% - var(--pc-shorten));
            background: linear-gradient(
              to bottom,
              rgba(var(--bg-rgb), 0) 0%,
              rgba(var(--bg-rgb), 0.75) 30%,
              rgba(var(--bg-rgb), 0.97) 55%,
              var(--bg) 75%
            );
            -webkit-backdrop-filter: blur(2px);
            backdrop-filter: blur(2px);
            border-radius: var(--radius-lg) var(--radius-lg) 0 0;
            padding: 22px 20px 4px;
          }

          .pc-hero__tagline,
          .pc-intro {
            max-width: none;
            color: var(--ink);
          }

          .pc-intro--full {
            display: none;
          }

          .pc-intro--short {
            display: block;
          }

          .pc-section {
            padding: 64px 18px;
          }

          /* Services only (not the 3-step "approach" grid) go 2-up on
             mobile instead of stacking to a single column. */
          .pc-cards {
            grid-template-columns: repeat(2, 1fr);
            gap: 12px;
          }

          .pc-card {
            padding: 20px 16px;
          }

          .pc-card__icon {
            width: 36px;
            height: 36px;
            margin-bottom: 14px;
          }

          .pc-card h3 {
            font-size: 15.5px;
          }

          .pc-card p {
            font-size: 13px;
            line-height: 1.5;
          }

          .pc-footer__card {
            padding: 44px 22px;
          }
        }
      `}</style>

      <div className="pc-bg-grid" aria-hidden="true" />

      <FloatingNav
        lang={lang}
        setLang={setLang}
        t={t}
        dark={dark}
        setDark={setDark}
        hidden={navHidden}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* Hero */}
      <header className="pc-hero">
        <div className="pc-hero__row">
          <div className="pc-hero__text" ref={heroTextRef}>
            <p className="pc-eyebrow pc-eyebrow--dark">
              <TypingRole texts={t.hero.roles} />
            </p>
            <h1 className="pc-hero__name">{t.hero.name}</h1>
            <div className="pc-hero__copy">
              <p className="pc-hero__tagline">{t.hero.tagline}</p>
              <p className="pc-intro pc-intro--full">{t.intro.full}</p>
              <p className="pc-intro pc-intro--short">{t.intro.short}</p>
            </div>
          </div>

          <div
            className="pc-photo"
            style={photoHeight ? { height: `${photoHeight}px` } : undefined}
          >
            {/* Drop your image at public/photo.jpg — Vercel serves anything
                in /public from the site root, so "/photo.jpg" resolves
                correctly both locally and once deployed. */}
            <img
              className="pc-photo__img"
              src="/photo.png"
              alt="Pavel Ciprian"
              onError={(e) => {
                e.currentTarget.style.display = "none";
                e.currentTarget.nextElementSibling.style.display = "flex";
              }}
            />

            <div className="pc-photo__fade" aria-hidden="true" />
          </div>
        </div>
      </header>

      {/* Approach */}
      <section id="approach" className="pc-section">
        <Reveal className="pc-section__head">
          <p className="pc-eyebrow pc-eyebrow--dark">{t.approach.eyebrow}</p>
          <h2 className="pc-section__title">{t.approach.title}</h2>
        </Reveal>

        <div className="pc-steps">
          {t.approach.steps.map((step, i) => (
            <Reveal key={step.n} className="pc-step" delay={i * 90}>
              <span className="pc-step__n">{step.n}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="pc-section">
        <Reveal className="pc-section__head">
          <p className="pc-eyebrow pc-eyebrow--dark">{t.services.eyebrow}</p>
          <h2 className="pc-section__title">{t.services.title}</h2>
        </Reveal>

        <div className="pc-cards">
          {t.services.items.map((item, i) => {
            const Icon = ICONS[item.icon];
            return (
              <Reveal key={item.title} className="pc-card" delay={(i % 3) * 90}>
                <div className="pc-card__icon">
                  <Icon size={20} strokeWidth={1.6} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Contact / footer */}
      <footer id="contact" className="pc-footer">
        <Reveal className="pc-footer__card">
          <p className="pc-eyebrow pc-footer__eyebrow">{t.footer.eyebrow}</p>
          <h2 className="pc-footer__title">{t.footer.title}</h2>
          <p className="pc-footer__text">{t.footer.text}</p>
          <a className="pc-footer__cta" href="mailto:ciprianpaveldev@gmail.com">
            {t.footer.cta}
            <ArrowUpRight size={16} />
          </a>
        </Reveal>

        <div className="pc-bottom">
          <span>Pavel Ciprian</span>
          <span>© {new Date().getFullYear()} · {t.footer.rights}</span>
        </div>
      </footer>
    </div>
  );
}
