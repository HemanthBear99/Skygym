import { useState, useRef } from "react";
import { business as b, phone } from "../config/business";
import { generate, options } from "../utils/generateEnquiry";
import { ArrowRight, Check } from "lucide-react";
export function FitnessEnquiry({ initial }: { initial: number }) {
  const [answers, save] = useState([initial, -1, -1]),
    [step, set] = useState(0),
    [lang, change] = useState(0),
    [edit, write] = useState<string | null>(null),
    [notice, say] = useState("");
  const box = useRef<HTMLDivElement>(null);
  function go(i: number) {
    set(i);
    say("");
    requestAnimationFrame(() => {
      box.current?.focus({ preventScroll: true });
      box.current?.scrollIntoView({ block: "start" });
    });
  }
  const message = step === 3 ? (edit ?? generate(answers, lang)) : "";
  return (
    <section id="enquire" className="split">
      <div>
        <small>04 / Your first step</small>
        <h2>
          Let’s plan{" "}
          <br />
          your first{" "}
          <br />
          visit<span>.</span>
        </h2>
      </div>
      <div ref={box} className="wizard" tabIndex={-1}>
        <div className="flex justify-between items-center">
          <small>
            {step === 3 ? "Review" : "Step 0" + (step + 1) + " / 03"}
          </small>
          <button
            onClick={() => {
              save([-1, -1, -1]);
              change(0);
              write(null);
              go(0);
            }}
          >
            Restart ↺
          </button>
        </div>
        <progress
          aria-label="Enquiry progress"
          max={3}
          value={Math.min(step + 1, 3)}
        />
        <div key={step} className="enter">
          <h3 aria-live="polite">
            {
              [
                "What is your fitness goal?",
                "What is your experience?",
                "When would you prefer to train?",
                "Your fitness plan starts here.",
              ][step]
            }
          </h3>
          {step < 3 ? (
            options[step].map((item, i) => (
              <button
                key={item}
                className="choice"
                aria-pressed={answers[step] === i}
                onClick={() => {
                  if (answers[step] !== i) write(null);
                  save(answers.map((x, j) => (j === step ? i : x)));
                }}
              >
                {item}
                {answers[step] === i ? <Check /> : <i />}
              </button>
            ))
          ) : (
            <>
              {answers.map((x, i) => (
                <button className="choice" key={i} onClick={() => go(i)}>
                  {options[i][x]} <small>Edit</small>
                </button>
              ))}
              <label>
                Message language
                <select
                  value={lang}
                  onChange={(e) => {
                    change(+e.target.value);
                    write(null);
                    say("");
                  }}
                >
                  <option value={0}>English</option>
                  <option value={1}>Telugu</option>
                  <option value={2}>Telugu written in English letters</option>
                </select>
              </label>
              <textarea
                aria-label="Enquiry message"
                lang={["en", "te", "te-Latn"][lang]}
                value={message}
                onChange={(e) => {
                  write(e.target.value);
                  say("");
                }}
              />
              <p>Changing your answers or language replaces edits.</p>
              <div className="actions">
                <button
                  className="btn"
                  disabled={!message.trim()}
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(message);
                      say("Copied");
                    } catch {
                      say("Select the message and copy it manually.");
                    }
                  }}
                >
                  Copy message
                </button>
                <a className="btn outlineBtn" href={phone}>
                  Call the gym
                </a>
                {b.whatsappEnabled && message.trim() && (
                  <a
                    className="btn"
                    href={b.whatsapp + "?text=" + encodeURIComponent(message)}
                  >
                    Open WhatsApp
                  </a>
                )}
              </div>
              <div role="status">{notice}</div>
            </>
          )}
          <div className="flex justify-between mt-6">
            <button disabled={!step} onClick={() => go(step - 1)}>
              ← Previous
            </button>
            {step < 3 && (
              <button
                className="btn"
                disabled={answers[step] < 0}
                onClick={() => go(step + 1)}
              >
                Next <ArrowRight />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
