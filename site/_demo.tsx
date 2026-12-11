// The org landing's live demo: a switchboard. Choosing a project re-colours the whole page in that project's colour,
// the way its own site looks, and gives its install line and its manual.
import { contrastRatio, PROJECT_ACCENTS, readableOn, useI18n, type ProjectId } from "@getnothing/docs";
import { Button } from "@getnothing/ui";
import { useEffect, useState } from "react";

import "./_demo.css";

const en = {
  project: "Project",
  pick: "Pick a project: the whole page takes its colour.",
  colour: "Colour",
  ink: "Ink",
  contrast: "Contrast",
  open: (name: string) => `Open the ${name} manual`,
  /** Each project's line on the screen. */
  lines: {
    ui: "Accessible React components",
    icons: "Icons in six styles",
    cli: "Components as source you own",
    mcp: "nothing ui for coding agents",
    config: "Presets and reusable CI",
    docs: "The sites you are reading",
    storybook: "Every story, live",
  },
};
type Copy = typeof en;
const fr: Copy = {
  project: "Projet",
  pick: "Choisissez un projet : toute la page prend sa couleur.",
  colour: "Couleur",
  ink: "Encre",
  contrast: "Contraste",
  open: (name) => `Ouvrir le manuel de ${name}`,
  lines: {
    ui: "Composants React accessibles",
    icons: "Icônes en six styles",
    cli: "Des composants en code source qui vous appartient",
    mcp: "nothing ui pour les agents de code",
    config: "Presets et CI réutilisable",
    docs: "Les sites que vous lisez",
    storybook: "Toutes les stories, en direct",
  },
};
const es: Copy = {
  project: "Proyecto",
  pick: "Elige un proyecto: toda la página toma su color.",
  colour: "Color",
  ink: "Tinta",
  contrast: "Contraste",
  open: (name) => `Abrir el manual de ${name}`,
  lines: {
    ui: "Componentes React accesibles",
    icons: "Iconos en seis estilos",
    cli: "Componentes como código fuente que es tuyo",
    mcp: "nothing ui para agentes de programación",
    config: "Presets y CI reutilizable",
    docs: "Los sitios que estás leyendo",
    storybook: "Todas las stories, en vivo",
  },
};
const COPY = { en, fr, es };

const CHANNELS: Array<{ id: keyof Copy["lines"]; name: string; install: string | null }> = [
  {
    id: "ui",
    name: "nothing ui",
    install: "pnpm add @getnothing/ui",
  },
  {
    id: "icons",
    name: "nothing icons",
    install: "pnpm add @getnothing/icons",
  },
  {
    id: "cli",
    name: "nothing cli",
    install: "npx @getnothing/cli init",
  },
  {
    id: "mcp",
    name: "nothing mcp",
    install: "npx -y @getnothing/mcp",
  },
  {
    id: "config",
    name: "nothing config",
    install: "pnpm add -D @getnothing/typescript",
  },
  {
    id: "docs",
    name: "nothing docs",
    install: "pnpm add -D @getnothing/docs",
  },
  { id: "storybook", name: "nothing storybook", install: null },
];

export default function Demo() {
  const { locale } = useI18n();
  const copy = COPY[locale];
  const [channel, setChannel] = useState<ProjectId>("website");
  const accent = PROJECT_ACCENTS[channel];
  const ink = readableOn(accent);
  const current = CHANNELS.find((entry) => entry.id === channel);

  // The page wears the chosen project's colour; leaving the page restores nothing, a reload starts over.
  useEffect(() => {
    const root = document.documentElement.style;
    root.setProperty("--nd-accent", accent);
    root.setProperty("--nd-accent-ink", ink);
  }, [accent, ink]);

  return (
    <div className="web-demo">
      <div data-nd-part="1" className="web-demo-channels" role="group" aria-label={copy.project}>
        {CHANNELS.map((entry) => (
          <Button
            key={entry.id}
            size="sm"
            variant={entry.id === channel ? "soft" : "outline"}
            tone="neutral"
            aria-pressed={entry.id === channel}
            onClick={() => setChannel(entry.id)}
          >
            <span
              className="web-demo-swatch"
              style={{ background: PROJECT_ACCENTS[entry.id] }}
              aria-hidden
            />
            {entry.name.replace("nothing ", "")}
          </Button>
        ))}
      </div>

      <div data-nd-part="2" className="web-demo-screen" aria-live="polite">
        {current ? (
          <>
            <p className="web-demo-name">{current.name}</p>
            <p className="web-demo-line">{copy.lines[current.id]}</p>
            {current.install && (
              <code className="web-demo-install">
                <span aria-hidden>$ </span>
                {current.install}
              </code>
            )}
          </>
        ) : (
          <>
            <p className="web-demo-name">getnothing</p>
            <p className="web-demo-line">{copy.pick}</p>
          </>
        )}
      </div>

      <div className="web-demo-footer">
        <dl className="nd-readout" data-nd-part="3">
          <div>
            <dt>{copy.colour}</dt>
            <dd>{accent}</dd>
          </div>
          <div>
            <dt>{copy.ink}</dt>
            <dd>{ink}</dd>
          </div>
          <div>
            <dt>{copy.contrast}</dt>
            <dd>{contrastRatio(accent, ink).toFixed(2)}:1</dd>
          </div>
        </dl>
        {current && (
          <div data-nd-part="4">
            <Button asChild>
              <a href={`https://${current.id}.getnothing.dev/${locale === "en" ? "" : `${locale}/`}`}>
                {copy.open(current.name)}
              </a>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
