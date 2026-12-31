import { WorkPage } from "../../../components/work";
import { metadataFor } from "../../../components/shell";
import { en } from "../../../content/en";
import { tr } from "../../../content/tr";

export const metadata = metadataFor(tr, "work");

export default function Page() {
  return <WorkPage c={tr} otherPath={en.work.path} />;
}
