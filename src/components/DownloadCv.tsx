import { Arrow } from "./Icon";

/** Google Drive's direct-download address for the English CV. */
const cvHref =
  "https://drive.google.com/uc?export=download&id=11MvS0hH9T819zmnkSw7KhiR9I6hEAbTR";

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
