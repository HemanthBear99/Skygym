# Replacing the graphic studies

Use rights-cleared files and written consent from recognizable people. Place these recommended filenames under public/images except hero.mp4 under public/videos. Prefer WebP or AVIF, sRGB, under 200 KB for portraits and 350 KB for landscapes. Aim for a poster below 180 KB. Use a short silent H.264 MP4 under 4 MB, optimized for fast start. Provide captions if adding speech.

|Slot|File|Pixels|Ratio|
|---|---|---|---|
|hero|hero.mp4|1920×1080|16:9|
|poster|poster.webp|1920×1080|16:9|
|interior|interior.webp|1920×1080|16:9|
|strength|strength.webp|1200×1500|4:5|
|cardio|cardio.webp|1200×1500|4:5|
|coaching|coaching.webp|1200×1500|4:5|
|equipment|equipment.webp|1500×1000|3:2|
|trainer|trainer.webp|1200×1600|3:4|
|community|community.webp|1920×1080|16:9|
|entrance|entrance.webp|1500×1000|3:2|
|gallery01|gallery01.webp|1200×1500|4:5|
|gallery02|gallery02.webp|1920×1080|16:9|
|gallery03|gallery03.webp|1500×1000|3:2|
|gallery04|gallery04.webp|1200×1500|4:5|
|gallery05|gallery05.webp|1920×1080|16:9|
|story|story.webp|1200×1600|3:4|

In src/config/media.ts replace the matching property with a spread, for example

```ts
interior: {
  ...slot("interior", "The floor", "16/9", 2),
  imageSource: "/images/interior.webp",
  approved: true,
  altText: "Describe the approved view here",
  objectPosition: "50% 35%",
  showLabel: false,
},
```

For hero set videoSource to /videos/hero.mp4 and posterSource to /images/poster.webp on the approved hero entry, or approve the separate poster entry with its imageSource. To show a still alone set hero.imageSource. Video takes precedence. Keep the subject near the center for square and portrait crops. Check controls, text contrast and crop at phone and desktop sizes. The gallery uses a square detail and tighter phone crops. Update the Brand studies label in Explore.tsx after all gallery files are verified. Set approved false to restore artwork.
