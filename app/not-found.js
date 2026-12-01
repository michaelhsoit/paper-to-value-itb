import Link from "next/link";
export default function NotFound() {
  return (
    <section className="journal-page"><div className="wrap narrow">
      <h1>This page was recycled.</h1>
      <p><Link href="/">Back to the campaign</Link></p>
    </div></section>
  );
}
