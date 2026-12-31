import type { ReactNode } from "react";
import type { Content } from "../content/types";
import { site } from "../content/site";
import { Nav } from "./nav";
import { Footer } from "./footer";
import { Effects } from "./effects";

type Props = { c: Content; ui?: Content["ui"]; home?: string; current?: string; children: ReactNode };

// Everything around the content that all pages share.
export function Frame({ c, ui = c.ui, home, current, children }: Props) {
  return (
    <>
      <a className="skip" href="#main">
        {ui.skip}
      </a>
      <div className="fx" aria-hidden="true">
        <div className="fx-dots" />
        <div className="fx-spot" />
        <div className="fx-noise" />
      </div>
      <Nav nav={c.nav} ui={ui} email={site.email} home={home} current={current} />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer f={c.footer} />
      <Effects />
    </>
  );
}
