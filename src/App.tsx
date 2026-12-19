import { useState, useRef, useEffect } from "react";
import {
  ArrowDown,
  ArrowUp,
  MapPin,
  Menu,
  X,
  Pause,
  Play,
  Phone,
  Navigation,
  ArrowUpRight,
} from "lucide-react";
import { business as b, phone } from "./config/business";
import { features as f } from "./config/features";
import { links } from "./config/content";
import { media } from "./config/media";
import { CTA } from "./ui/CTA";
import Media from "./ui/MediaPlaceholder";
import { FitnessEnquiry } from "./components/FitnessEnquiry";
import { FAQ, Training, Gallery } from "./components/Explore";

function NavigationBar() {
  const menu = useRef<HTMLDialogElement>(null);
  const [active, set] = useState("");
  useEffect(() => {
    function scroll() {
      document
        .querySelector("header")
        ?.classList.toggle("compact", scrollY > 40);
      set(
        links.find(([id]) => {
          const rect = document.getElementById(id)!.getBoundingClientRect();
          return rect.top <= 160 && rect.bottom > 160;
        })?.[0] ?? "",
      );
    }
    scroll();
    window.addEventListener("scroll", scroll);
    const desktop = matchMedia("(min-width: 801px)");
    function layoutChanged() {
      if (desktop.matches) menu.current?.close();
      scroll();
    }
    desktop.addEventListener("change", layoutChanged);
    return () => {
      removeEventListener("scroll", scroll);
      desktop.removeEventListener("change", layoutChanged);
    };
  }, []);
  return (
    <>
      <header>
        <a href="#home" className="logo">
          <i />
          SKY GYM
        </a>
        <nav className="desktop">
          {links.map(([id, label]) => (
            <a
              key={id}
              href={"#" + id}
              aria-current={active === id ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <CTA href="#enquire">Enquire now</CTA>
        <button
          className="mobile"
          aria-label="Open menu"
          onClick={() => menu.current?.showModal()}
        >
          <Menu />
        </button>
      </header>
      <dialog ref={menu} aria-label="Menu">
        <button aria-label="Close menu" onClick={() => menu.current?.close()}>
          <X />
        </button>
        <nav onClick={() => menu.current?.close()}>
          {[["home", "Home"], ...links, ["enquire", "Enquire Now"]].map(
            ([id, label], i) => (
              <a key={id} href={"#" + id}>
                <small>0{i + 1}</small>
                {label}
              </a>
            ),
          )}
          <a href={b.instagram}>Instagram</a>
          <a href={phone}>{b.phoneDisplay}</a>
        </nav>
      </dialog>
      <nav className="mobile dock">
        <a href={phone}>
          <Phone />
          Call
        </a>
        <a href={b.googleMaps}>
          <Navigation />
          Directions
        </a>
        <a href="#enquire">
          Enquire
          <ArrowUpRight />
        </a>
      </nav>
    </>
  );
}
function Hero() {
  const [paused, pause] = useState(false);
  return (
    <div id="home" className={paused ? "still" : ""}>
      <section
        className="hero"
        onPointerMove={(e) => {
          if (e.pointerType === "mouse")
            e.currentTarget.style.setProperty(
              "--shift",
              (e.clientX / innerWidth - 0.5) * 22 + "px",
            );
        }}
      >
        <div className="identity">
          <small>
            <i />
            {b.location} / {b.region} / India
          </small>
          <h1>
            <div>
              <span>Sky</span>
            </div>
            <div>
              <span className="stroke">Gym</span>
              <i />
            </div>
          </h1>
        </div>
        <div className="stage">
          <div className="gridlines" />
          <div className="orbit" />
          <Media
            {...media.hero}
            posterSource={
              media.hero.posterSource ||
              (media.poster.approved ? media.poster.imageSource : null)
            }
            showLabel={false}
          />
          <small className="index">01 / 06 &nbsp; — &nbsp; Strength</small>
        </div>
        <div className="pitch">
          <h2>
            Built in {b.location}.<br />
            <span>Beyond limits.</span>
          </h2>
          <p>
            Start where you are.
            <br />
            Show up. Put in the work.
          </p>
        </div>
        <div className="actions">
          <CTA href="#visit">Plan your visit</CTA>
          <a className="btn textBtn" href="#gym">
            Explore the gym <ArrowDown />
          </a>
        </div>
        <button
          className="circle playback"
          aria-label={paused ? "Play motion" : "Pause motion"}
          onClick={() => pause(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      </section>
      <div className="ticker" aria-hidden>
        {[0, 1].map((i) => (
          <div key={i}>
            {[
              "Strength",
              "Discipline",
              "Consistency",
              "Movement",
              "Community",
              "Sky Gym",
            ].map((x) => (
              <span key={x}>
                {x}
                <i />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
export default function App() {
  const [preset, choose] = useState({ initial: -1, key: 0 });
  useEffect(() => {
    let active = true,
      cleanup: (() => void) | undefined;
    const timer = setTimeout(() => {
      import("./motion").then(({ startMotion }) => {
        if (active) cleanup = startMotion();
      });
    }, 900);
    return () => {
      active = false;
      clearTimeout(timer);
      cleanup?.();
    };
  }, []);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <NavigationBar />
      <main id="main">
        <Hero />
        <section className="split" id="gym">
          <Media {...media.story} />
          <div>
            <small>01 / The Gym</small>
            <h2>
              Every rep.
              <br />
              Every drop.
              <br />
              Every day<span>.</span>
            </h2>
            <p>Fitness starts with showing up.</p>
            <p>
              Whether you’re walking in for the first time or chasing a personal
              best, it starts with a decision to keep going. Right here in{" "}
              {b.location}.
            </p>
            <CTA href="#experience" kind="textBtn">
              Discover the experience
            </CTA>
          </div>
        </section>
        <Training
          choose={(initial) => choose({ initial, key: preset.key + 1 })}
        />
        <Gallery />
        <section className="statement paper">
          <h2>
            {"You don’t|have to be|great to|start.|You just|have to|start."
              .split("|")
              .map((x, i) => (
                <b key={i}>{x}</b>
              ))}
          </h2>
          <CTA href="#enquire" kind="black">
            Take the first step
          </CTA>
        </section>
        <FitnessEnquiry initial={preset.initial} key={preset.key} />
        <section className="community">
          <small>05 / Community</small>
          <h2>
            Stronger
            <br />
            together<span>.</span>
          </h2>
          <Media {...media.community} />
          <p>
            The first day is easier when you’re surrounded by people working
            towards something of their own.
          </p>
          <div className="actions">
            <CTA href={b.instagram}>Follow Sky Gym</CTA>
            <CTA kind="textBtn" href={b.googleMaps}>
              Reviews on Google
            </CTA>
          </div>
          {f.showTrainers &&
            b.trainers.map((t, i) => (
              <article key={t.name}>
                {i === 0 && <Media {...media.trainer} />}
                <h3>{t.name}</h3>
                {t.bio}
              </article>
            ))}
          {f.showReviews &&
            b.reviews.map((r) => (
              <blockquote key={r.author}>
                {r.text} — {r.author}
              </blockquote>
            ))}
        </section>
        <section className="lime">
          <h2>
            Ready to
            <br />
            get started?
          </h2>
          {f.showPricing &&
            b.membershipPlans
              .filter((x) => x.active)
              .map((x) => (
                <article key={x.name}>
                  <h3>
                    {x.featured && "★ "}
                    {x.name}
                  </h3>
                  {x.price} / {x.duration}
                  <p>{x.benefits.join(" · ")}</p>
                </article>
              ))}
          <div className="actions">
            <CTA href="#enquire" kind="black">
              Ask about membership
            </CTA>
            <CTA href="#visit" kind="outlineBtn">
              Plan your visit
            </CTA>
            <CTA href={phone} kind="textBtn">
              Call the gym
            </CTA>
          </div>
        </section>
        <FAQ />
        <section id="visit">
          <small>06 / Visit us</small>
          <h2>
            See you in
            <br />
            {b.location}
            <span>.</span>
          </h2>
          <div className="split">
            <div>
              <h3>{b.businessName}</h3>
              <address>
                {b.address}
                <br />
                {b.landmark}
                <br />
                {b.location}, {b.region} {b.postal}
                <br />
                <a href={phone}>{b.phoneDisplay}</a>
              </address>
              <div className="actions">
                <CTA href={b.googleMaps}>Get directions</CTA>
                <CTA href={phone} kind="textBtn">
                  Call now
                </CTA>
                <CTA href={b.instagram} kind="textBtn">
                  Instagram
                </CTA>
              </div>
            </div>
            <div className="map" aria-hidden>
              <MapPin />
              {b.location}
            </div>
          </div>
        </section>
      </main>
      <footer>
        <nav>
          {links.map(([id, x]) => (
            <a key={id} href={"#" + id}>
              {x}
            </a>
          ))}
          <a href={b.instagram}>Instagram</a>
          <a href={phone}>Phone</a>
          <a href={b.googleMaps}>Directions</a>
          <a href="#enquire">Membership enquiry</a>
          <a href="#home">
            Back to top <ArrowUp />
          </a>
        </nav>
        <div className="end">
          SKY GYM<span>.</span>
        </div>
        <div className="flex flex-wrap justify-between gap-4">
          {b.showAgencyCredit && (
            <small>Website concept by {b.agencyName}</small>
          )}
          {b.demoMode && (
            <small>
              Unofficial website concept for demonstration purposes.
            </small>
          )}
        </div>
      </footer>
    </>
  );
}
