// Neon Apex Kart GP — entrypoint.
//   node main.ts           print the entry dossier and verify shipped files (deterministic, exits 0)
//   node main.ts --serve   serve the game at http://localhost:3000
import { readFileSync, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));

const DOSSIER = {
  title: "Neon Apex Kart GP — Sunset Bay Grand Prix",
  genre: "kart racer (pseudo-3D, canvas, one static file, zero external assets)",
  play: "Open index.html in any desktop or mobile browser, or run: node main.ts --serve",
  race: "8 racers (you + 7 AI rivals), 3 laps, Sunset Bay coastal circuit",
  systems: [
    "Drift-boost tiers: hold SHIFT while steering, blue -> orange -> purple sparks, release to boost",
    "Item warfare from ? boxes: TURBO, BANANA, homing SHELL, STAR, LIGHTNING",
    "AI rivals with racing lines, banana dodging, spin-outs and gentle rubber-banding",
    "Kart-to-kart contact, off-road slowdown, roadside collisions, centrifugal curve force",
    "Countdown lights, lap timing with best lap, live position, minimap, finish standings + confetti",
    "Synthesized WebAudio engine hum and effects (no audio files), mute with M",
    "Menu with kart colour picker and Rookie/Pro/Legend rival difficulty, pause, touch controls",
  ],
  controls: "Arrows/WASD drive, SHIFT or SPACE drift, ENTER/E/X use item, P pause, M mute, R race again",
  screenshots: [
    "screenshots/01-menu.png",
    "screenshots/02-final-lap-boost.png",
    "screenshots/03-purple-drift.png",
    "screenshots/04-champion.png",
  ],
};

if (process.argv.includes("--serve")) {
  const html = readFileSync(join(root, "index.html"));
  const port = Number(process.env.PORT || 3000);
  createServer((req, res) => {
    if (req.url === "/" || req.url === "/index.html") {
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      res.end(html);
    } else {
      res.writeHead(404, { "content-type": "text/plain" });
      res.end("not found");
    }
  }).listen(port, () => console.log(`Neon Apex Kart GP at http://localhost:${port}`));
} else {
  const required = ["index.html", "README.md", "LICENSE", ...DOSSIER.screenshots];
  const files = required.map((f) => {
    const p = join(root, f);
    return { file: f, present: existsSync(p), bytes: existsSync(p) ? statSync(p).size : 0 };
  });
  console.log(JSON.stringify({ ...DOSSIER, files }, null, 2));
  const missing = files.filter((f) => !f.present);
  if (missing.length) {
    console.error("Missing shipped files:", missing.map((f) => f.file).join(", "));
    process.exit(1);
  }
}
