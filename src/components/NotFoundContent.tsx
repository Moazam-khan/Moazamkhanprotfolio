import Link from "next/link";
import { Arrow } from "@/components/Icon";

/** Shared 404 body: English first, with an Arabic route back for RTL visitors. */
export function NotFoundContent() {
  return (
    <div className="container inner-page not-found">
      <p className="eyebrow">404 / A small detour</p>
      <h1>
        This page took
        <br />
        <em>a different route.</em>
      </h1>
      <p>
        The page you’re looking for isn’t here. Let’s get you back to the work.
      </p>
      <div className="not-found-actions">
        <Link className="button button-light" href="/">
          Back to the homepage <Arrow direction="left" />
        </Link>
        <Link className="button" href="/work/">
          Browse selected work <Arrow />
        </Link>
      </div>
      <p className="not-found-ar" lang="ar" dir="rtl">
        الصفحة غير موجودة.{" "}
        <Link className="text-link" href="/ar/">
          العودة إلى الصفحة الرئيسية
        </Link>
      </p>
    </div>
  );
}
