import { Arrow } from "./Icon";

/** Google Drive's direct-download address for the English CV. */
const cvHref =
  "https://drive.google.com/uc?export=download&id=1pNOu55jUfC8n2y2Q279nxYW-FIFaZK5A";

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
