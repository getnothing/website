// The org landing's live demo: a switchboard. Choosing a project re-colours the whole page in that project's colour,
// the way its own site looks, and gives its install line and its manual.
import { contrastRatio, PROJECT_ACCENTS, readableOn, type ProjectId } from "@getnothing/docs";
import { Button } from "@getnothing/ui";
import { useEffect, useState } from "react";

import "./_demo.css";

const CHANNELS: Array<{ id: ProjectId; name: string; line: string; install: string | null }> = [
  {
    id: "ui",
    name: "nothing ui",
    line: "Accessible React components",
    install: "pnpm add @getnothing/ui",
  },
  {
    id: "icons",
    name: "nothing icons",
    line: "Icons in six styles",
    install: "pnpm add @getnothing/icons",
  },
  {
    id: "cli",
    name: "nothing cli",
    line: "Components as source you own",
    install: "npx @getnothing/cli init",
  },
  {
    id: "mcp",
    name: "nothing mcp",
    line: "nothing ui for coding agents",
    install: "npx -y @getnothing/mcp",
  },
  {
    id: "config",
    name: "nothing config",
    line: "Presets and reusable CI",
    install: "pnpm add -D @getnothing/typescript",
  },
  {
    id: "docs",
    name: "nothing docs",
    line: "The sites you are reading",
    install: "pnpm add -D @getnothing/docs",
  },
  { id: "storybook", name: "nothing storybook", line: "Every story, live", install: null },
];

export default function Demo() {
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
      <div data-nd-part="1" className="web-demo-channels" role="group" aria-label="Project">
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
            <p className="web-demo-line">{current.line}</p>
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
            <p className="web-demo-line">Pick a project: the whole page takes its colour.</p>
          </>
        )}
      </div>

      <div className="web-demo-footer">
        <dl className="nd-readout" data-nd-part="3">
          <div>
            <dt>Colour</dt>
            <dd>{accent}</dd>
          </div>
          <div>
            <dt>Ink</dt>
            <dd>{ink}</dd>
          </div>
          <div>
            <dt>Contrast</dt>
            <dd>{contrastRatio(accent, ink).toFixed(2)}:1</dd>
          </div>
        </dl>
        {current && (
          <div data-nd-part="4">
            <Button asChild>
              <a href={`https://getnothing.github.io/${current.id}/`}>
                Open the {current.name} manual
              </a>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
