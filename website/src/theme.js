// Font system for the customer website.
// The owner chooses fonts in Admin → Settings → Fonts. Changes apply to every page.

export const FONTS = [
  { name: "Playfair Display", kind: "serif" },
  { name: "Cormorant Garamond", kind: "serif" },
  { name: "Lora", kind: "serif" },
  { name: "Poppins", kind: "sans" },
  { name: "Montserrat", kind: "sans" },
  { name: "DM Sans", kind: "sans" },
  { name: "Inter", kind: "sans" }
];

export const DEFAULT_FONTS = { hero: "Playfair Display", heading: "Poppins", body: "Inter" };

const TAMIL = { serif: '"Noto Serif Tamil"', sans: '"Noto Sans Tamil"' };

function resolve(key, value) {
  const name = FONTS.some((f) => f.name === value) ? value : DEFAULT_FONTS[key];
  return FONTS.find((f) => f.name === name);
}

// Tamil letters fall back to a matching Tamil font, so Tamil text always looks right
function stack(font) {
  return `"${font.name}", ${TAMIL[font.kind]}, ${font.kind === "serif" ? "serif" : "sans-serif"}`;
}

// Loads the chosen fonts and sets CSS variables used by every page.
export function applyFonts(saved) {
  const chosen = { ...DEFAULT_FONTS, ...(saved || {}) };
  const hero = resolve("hero", chosen.hero);
  const heading = resolve("heading", chosen.heading);
  const body = resolve("body", chosen.body);

  const families = [...new Set([hero, heading, body].map((f) => f.name))]
    .map((n) => `family=${n.replace(/ /g, "+")}:wght@400;600;700`)
    .join("&");
  const href = `https://fonts.googleapis.com/css2?${families}` +
    `&family=Noto+Sans+Tamil:wght@400;600;700&family=Noto+Serif+Tamil:wght@400;600;700&display=swap`;

  let link = document.getElementById("fb-fonts");
  if (!link) {
    link = document.createElement("link");
    link.id = "fb-fonts";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }
  if (link.getAttribute("href") !== href) link.href = href;

  const root = document.documentElement.style;
  root.setProperty("--font-hero", stack(hero));
  root.setProperty("--font-heading", stack(heading));
  root.setProperty("--font-body", stack(body));
  return { hero: hero.name, heading: heading.name, body: body.name };
}
