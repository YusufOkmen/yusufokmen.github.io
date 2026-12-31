import type { Content } from "../content/types";
import { site } from "../content/site";
import { Frame } from "./frame";
import { Hero } from "./hero";
import { Marquee } from "./marquee";
import { About } from "./about";
import { WorkCards } from "./work";
import { Projects } from "./projects";
import { Experience } from "./experience";
import { Skills } from "./skills";
import { Contact } from "./contact";
import { CvDialog } from "./cv-dialog";

export function Portfolio({ c }: { c: Content }) {
  return (
    <Frame c={c}>
      <Hero c={c} />
      <Marquee m={c.marquee} />
      <About a={c.about} locale={c.locale} />
      <WorkCards w={c.work} />
      <Projects p={c.projects} />
      <Experience e={c.experience} />
      <Skills s={c.skills} />
      <Contact k={c.contact} cv={c.cv} lang={c.lang} email={site.email} locale={c.locale} />
      <CvDialog cv={c.cv} />
    </Frame>
  );
}
