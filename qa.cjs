const { chromium } = require("playwright"),
  sharp = require("sharp"),
  assert = require("node:assert/strict"),
  fs = require("fs");
fs.mkdirSync("screenshots", { recursive: true });
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const p = await browser.newPage({
      reducedMotion: "reduce",
      permissions: ["clipboard-read", "clipboard-write"],
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message))
      .on("console", (m) => {
        if (m.type() === "error") errors.push(m.text());
      })
      .on("response", (r) => {
        if (r.status() >= 400) errors.push(r.url());
      });
    p.setDefaultTimeout(4000);
    await p.goto(process.env.URL || "http://127.0.0.1:5173", {
      waitUntil: "networkidle",
    });
    await p.evaluate(() => document.fonts.ready);
    const loc = (s) => p.locator(s),
      click = (s) => loc(s).first().click();
    for (const width of [
      1440, 390, 320, 360, 375, 412, 430, 768, 1024, 1280, 1920,
    ]) {
      await p.setViewportSize({
        width,
        height:
          width === 768 ? 1024 : width > 1500 ? 1080 : width > 800 ? 900 : 844,
      });
      await p.waitForTimeout(100);
      const bounds = await p.evaluate(() => [
        document.body.scrollWidth,
        ...[
          ...document.querySelectorAll(
            "h2,h1,.end,.btn,.row button,.hero .actions",
          ),
        ]
          .filter((e) => e.scrollWidth > e.clientWidth + 2)
          .map((e) => e.innerText),
      ]);
      assert.deepEqual(
        bounds,
        [width],
        "Overflow at " + width + "px: " + bounds,
      );
      if ([1440, 390, 768, 375, 1920].includes(width)) {
        const base = "screenshots/" + width;
        await sharp(await p.screenshot({ path: base + ".png" }))
          .resize(width > 900 ? 680 : 300)
          .toFile(base + ".jpg");
        await sharp(
          await p.screenshot({ path: base + "-full.png", fullPage: true }),
        )
          .resize(width > 900 ? 200 : 105)
          .toFile(base + "-full.jpg");
      }
    }
    if (process.argv[2] === "visual") return;
    assert.equal(await loc('.intro,img,video,[href*="wa.me"]').count(), 0);
    assert(
      await p.evaluate(() =>
        [...document.links].every((a) => {
          const h = a.getAttribute("href");
          return h.startsWith("#")
            ? document.querySelector(h)
            : [
                "tel:+919949891230",
                "https://www.instagram.com/skygym_08/",
                "https://www.google.com/maps/search/?api=1&query=Sky+Gym+Kothagudem&query_place_id=ChIJn-AT2DMXNDoRXd7MVnTwclY",
              ].includes(h);
        }),
      ),
    );
    await click(".hero .btn");
    assert(p.url().endsWith("#visit"));
    await click(".hero .textBtn");
    assert(p.url().endsWith("#gym"));
    for (let slide = 2; slide <= 6; slide++) {
      await click('[aria-label="Next slide"]');
      await loc('#experience progress[value="' + slide + '"]').waitFor();
    }
    await loc(".rail").press("ArrowLeft");
    await loc('#experience progress[value="5"]').waitFor();
    for (let i = 0; i < 5; i++) {
      const r = loc(".focusGrid .row").nth(i);
      await r.locator("button").click();
      await r.locator("a").click();
      assert.equal(
        await loc(".choice").nth(i).getAttribute("aria-pressed"),
        "true",
      );
      await click(".wizard .btn");
      assert(await loc(".wizard .btn").isDisabled());
      await loc(".choice")
        .nth(i % 3)
        .click();
      await click(".wizard .btn");
      await loc(".choice")
        .nth(i % 3)
        .click();
      await click(".wizard .btn");
      for (let j = 0; j < 3; j++) {
        await loc("select").selectOption(String(j));
        const msg = await loc("textarea").inputValue();
        assert(!msg.includes("undefined"));
        assert(msg.startsWith(["Hi", "నమస్తే", "Namaste"][j]));
      }
      await loc("textarea").fill("Sky Gym QA");
      await click(".wizard .btn");
      assert.equal(
        await p.evaluate(() => navigator.clipboard.readText()),
        "Sky Gym QA",
      );
      await click(".wizard button");
      assert(await loc(".wizard .btn").isDisabled());
    }
    for (const el of await loc(".paper.split .row button").all()) {
      await el.press("Enter");
      assert.equal(await el.getAttribute("aria-expanded"), "true");
    }
    await click('footer [href="#home"]');
    await p.setViewportSize({ width: 375, height: 812 });
    await click('[aria-label="Open menu"]');
    await p.keyboard.press("Escape");
    assert(await loc("dialog").isHidden());
    await click('[aria-label="Open menu"]');
    await p.setViewportSize({ width: 844, height: 390 });
    await loc("dialog").waitFor({ state: "hidden" });
    assert(
      await loc(".hero .actions").evaluate(
        (el) => el.getBoundingClientRect().bottom <= innerHeight,
      ),
    );
    await p.setViewportSize({ width: 375, height: 812 });
    await click('[aria-label="Open menu"]');
    await click('dialog [href="#training"]');
    await click('.dock [href="#enquire"]');
    await p.emulateMedia({ reducedMotion: "no-preference" });
    await p.goto(p.url().split("#")[0] + "?intro");
    await loc(".intro").waitFor();
    await p.waitForTimeout(1600);
    assert(await loc(".intro").isHidden());
    await click(".playback");
    await p.reload();
    await loc("h1").waitFor();
    assert(await loc(".intro").isHidden());
    console.log("errors", errors);
    assert.equal(errors.length, 0);
  } finally {
    await browser.close();
  }
})();
