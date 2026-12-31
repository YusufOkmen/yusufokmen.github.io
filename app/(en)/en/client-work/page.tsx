import { WorkPage } from "../../../../components/work";
import { metadataFor } from "../../../../components/shell";
import { en } from "../../../../content/en";
import { tr } from "../../../../content/tr";

export const metadata = metadataFor(en, "work");

export default function Page() {
  return <WorkPage c={en} otherPath={tr.work.path} />;
}
