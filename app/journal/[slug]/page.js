import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getPost, formatDate } from "@/lib/posts";
import { FEED_LINKS, PLEDGE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  return post ? { title: post.title, description: post.excerpt } : {};
}

export default async function Post({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const igLink = post.feed ? FEED_LINKS[post.feed] : "";
  return (
    <article className="post">
      <div className="wrap narrow">
        <Link href="/journal" className="back">← All stories</Link>
        <p className="eyebrow">{post.kicker}</p>
        <h1>{post.title}</h1>
        <time>{formatDate(post.date)}</time>
        <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
        <div className="post-cta">
          {igLink && <a className="btn ghost dark-text" href={igLink} target="_blank" rel="noopener noreferrer">See the Instagram post</a>}
          <a className="btn" href={PLEDGE_URL || "/#pledge"} {...(PLEDGE_URL ? { target: "_blank", rel: "noopener noreferrer" } : {})}>Sign the pledge →</a>
        </div>
      </div>
    </article>
  );
}
