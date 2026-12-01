import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";

const postsDir = path.join(process.cwd(), "posts");

function read(file) {
  const slug = file.replace(/\.md$/, "");
  const { data, content } = matter(fs.readFileSync(path.join(postsDir, file), "utf8"));
  return {
    slug,
    title: data.title ?? slug,
    kicker: data.kicker ?? "",
    date: data.date ? new Date(data.date).toISOString() : null,
    excerpt: data.excerpt ?? "",
    feed: data.feed ?? null,
    content,
  };
}

export function getAllPosts() {
  return fs
    .readdirSync(postsDir)
    .filter((f) => f.endsWith(".md"))
    .map(read)
    .sort((a, b) => (a.date ?? "").localeCompare(b.date ?? ""));
}

export function getPost(slug) {
  const file = `${slug}.md`;
  if (!fs.existsSync(path.join(postsDir, file))) return null;
  const post = read(file);
  return { ...post, html: marked.parse(post.content) };
}

export function formatDate(iso) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  });
}
