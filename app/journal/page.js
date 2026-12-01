import Link from "next/link";
import { getAllPosts, formatDate } from "@/lib/posts";

export const metadata = { title: "Journal" };

export default function Journal() {
  const posts = getAllPosts();
  return (
    <section className="journal-page">
      <div className="wrap narrow">
        <p className="eyebrow">Campaign journal</p>
        <h1>The stories behind each post.</h1>
        <p className="lede">Every Instagram feed answers a gap we found in our survey. Here is the longer version of each.</p>
        <ul className="journal-list">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={`/journal/${p.slug}`}>
                <span className="jcard-kicker">{p.kicker}</span>
                <h2>{p.title}</h2>
                <p>{p.excerpt}</p>
                <time>{formatDate(p.date)}</time>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
