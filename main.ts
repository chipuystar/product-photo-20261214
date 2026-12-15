import { mkdirSync, writeFileSync } from "node:fs";

const entry = `FORMULA: Studio e-commerce photo of [PRODUCT+material/colour/finish], centred, [ANGLE 45° three-quarter/straight-on/top-down], [LENS 85mm f/8, tack-sharp], [BACKGROUND seamless matte white/pastel], [LIGHTING big softbox left, fill right, rim behind, controlled reflections], soft contact shadow, [PROP none/one scale cue], [STYLE clean premium/minimal playful], true colour, crisp label, no hands/clutter, square crop, copy space above.
EXAMPLE: Studio e-commerce photo of a matte sage ceramic mug, centred, 45° three-quarter, 85mm f/8, tack-sharp, seamless warm-white background, big softbox left, fill right, rim behind, controlled reflections, soft contact shadow, one linen napkin, clean premium, true colour, crisp glaze, no hands/clutter, square crop, copy space above.
`;

const words = entry.trim().split(/\s+/).length;
const requiredSlots = ["[PRODUCT", "[ANGLE", "[LENS", "[BACKGROUND", "[LIGHTING", "[PROP", "[STYLE", "EXAMPLE:"];
const missing = requiredSlots.filter((slot) => !entry.includes(slot));
if (entry.length > 780 || words >= 120 || missing.length > 0) {
  console.error(`Invalid entry: ${entry.length} chars, ${words} words, missing ${missing.join(", ")}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
