import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export function startMotion() {
  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion:no-preference)", () => {
    gsap.utils
      .toArray<HTMLElement>("section:not(.statement,.hero) h2,.end")
      .forEach((el) =>
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: "top 96%", once: true },
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        }),
      );
    gsap.from(".statement b", {
      scrollTrigger: {
        trigger: ".statement",
        start: "top 90%",
        end: "bottom 90%",
        scrub: true,
      },
      opacity: 0.72,
      xPercent: -4,
      stagger: 0.25,
    });
    gsap.to(".statement", {
      backgroundColor: "#c5ff32",
      scrollTrigger: {
        trigger: ".statement",
        start: "center center",
        end: "bottom center",
        scrub: true,
      },
    });
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  });
  const ro = new ResizeObserver(() => ScrollTrigger.refresh());
  ro.observe(document.querySelector("main")!);
  return () => {
    ro.disconnect();
    mm.revert();
  };
}
