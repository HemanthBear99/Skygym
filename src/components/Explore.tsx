import { useState, useRef, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Plus } from "lucide-react";
import { goals, gallery } from "../config/content";
import { business as b, phone } from "../config/business";
import { features } from "../config/features";
import Media from "../ui/MediaPlaceholder";
import { CTA } from "../ui/CTA";
function Accordion({
  items,
  preview,
}: {
  items: [string, ReactNode][];
  preview?: (i: number) => void;
}) {
  const [active, set] = useState(-1);
  return (
    <div>
      {items.map(([name, body], i) => (
        <div className="row" key={name} onMouseEnter={() => preview?.(i)}>
          <h3>
            <button
              aria-expanded={active === i}
              onFocus={() => preview?.(i)}
              onClick={() => {
                set(active === i ? -1 : i);
                preview?.(i);
              }}
            >
              <small>0{i + 1}</small>
              {name}
              <Plus />
            </button>
          </h3>
          <div className="drawer" inert={active !== i}>
            <div>{body}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
export function Training({ choose }: { choose: (i: number) => void }) {
  const [i, set] = useState(0);
  return (
    <section className="paper" id="training">
      <small>02 / Find your focus</small>
      <h2>
        What are you
        <br />
        training for?
      </h2>
      <div className="focusGrid">
        <Accordion
          preview={set}
          items={goals.map(([name, , copy, slot], j) => [
            name,
            <>
              <Media {...slot} className="mobile" />
              <p>{copy}</p>
              <CTA href="#enquire" click={() => choose(j)} kind="textBtn">
                Ask about this goal
              </CTA>
            </>,
          ])}
        />
        <Media key={i} {...goals[i][3]} className="desktop enter" />
      </div>
    </section>
  );
}
export function Gallery() {
  const rail = useRef<HTMLDivElement>(null),
    [n, set] = useState(0);
  function move(i: number) {
    const el = rail.current;
    if (el && el.children[i])
      el.scrollTo({
        left: (el.children[i] as HTMLElement).offsetLeft,
        behavior: matchMedia("(prefers-reduced-motion:reduce)").matches
          ? "instant"
          : "smooth",
      });
  }
  return (
    <section id="experience">
      <small>03 / The space</small>
      <h2>
        Inside{" "}
        <br />
        Sky Gym<span>.</span>
      </h2>
      <div className="galleryControls flex justify-between items-center mb-5">
        <small aria-live="polite">Brand studies / 0{n + 1} of 06</small>
        <div className="flex gap-2">
          <button
            className="circle"
            aria-label="Previous slide"
            disabled={!n}
            onClick={() => move(n - 1)}
          >
            <ArrowLeft />
          </button>
          <button
            className="circle"
            aria-label="Next slide"
            disabled={n === gallery.length - 1}
            onClick={() => move(n + 1)}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
      <div
        className="rail"
        ref={rail}
        tabIndex={0}
        role="region"
        aria-label="Sky Gym gallery"
        onKeyDown={(e) => {
          if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
            e.preventDefault();
            move(n + (e.key === "ArrowRight" ? 1 : -1));
          }
        }}
        onScroll={(e) => {
          const el = e.currentTarget;
          set(
            Array.from(el.children).reduce(
              (best, c, i) =>
                Math.abs((c as HTMLElement).offsetLeft - el.scrollLeft) <
                Math.abs(
                  (el.children[best] as HTMLElement).offsetLeft - el.scrollLeft,
                )
                  ? i
                  : best,
              0,
            ),
          );
        }}
      >
        {gallery.map((m, i) => (
          <figure key={m.id} aria-label={"Slide " + (i + 1) + " " + m.title}>
            <Media {...m} />
          </figure>
        ))}
      </div>
      <progress
        max={gallery.length}
        value={n + 1}
        aria-label="Gallery position"
      />
    </section>
  );
}
export function FAQ() {
  const call = <a href={phone}>Call {b.phoneDisplay}</a>;
  return (
    <section className="split paper">
      <h2>
        Before you
        <br />
        step in.
      </h2>
      <Accordion
        items={[
          [
            "Where is Sky Gym located?",
            <p>
              {b.address}, {b.landmark}, {b.location}.
            </p>,
          ],
          [
            "How can I enquire about membership?",
            <p>
              <a href="#enquire">Prepare a membership enquiry</a> or call the
              gym.
            </p>,
          ],
          [
            "How can I contact the gym?",
            <p>
              {call} or visit <a href={b.instagram}>Instagram</a>.
            </p>,
          ],
          [
            "What are the opening hours?",
            <p>
              {features.showOpeningHours && b.openingHours ? (
                b.openingHours
              ) : (
                <>{call} to check today’s hours.</>
              )}
            </p>,
          ],
          [
            "How can I ask about personal training?",
            <p>{call} to ask about availability and fees.</p>,
          ],
          [
            "How do I get directions?",
            <p>
              <a href={b.googleMaps}>Open Sky Gym in Google Maps</a> and choose
              Directions.
            </p>,
          ],
          [
            "I'm a beginner. How can I get started?",
            <p>
              Choose “I’m just getting started” in the{" "}
              <a href="#enquire">visit planner</a> and ask what to bring.
            </p>,
          ],
        ]}
      />
    </section>
  );
}
