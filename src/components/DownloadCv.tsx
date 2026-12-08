import { Arrow } from "./Icon";

/** Google Drive's direct-download address for the English CV. */
const cvHref =
  "https://drive.google.com/uc?export=download&id=1JztO5CEhlSrl3ebyRki6di2agy77Dg4v";

export function DownloadCv({
  className = "text-link",
}: {
  className?: string;
}) {
  return (
    <a className={className} href={cvHref}>
      Download CV <Arrow direction="down" />
    </a>
  );
}
