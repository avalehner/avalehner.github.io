import { useLayoutEffect, useRef } from "react";
import { posts } from "../data/posts";
import styles from "./css/PostPage.module.css";

export default function PostPage({ slug }: { slug: string }) {
  const article = useRef<HTMLElement>(null);
  const post = Object.hasOwn(posts, slug) ? posts[slug as keyof typeof posts] : null;
  const title = post?.title ?? "post not found";

  useLayoutEffect(() => {
    article.current?.scrollIntoView({ block: "start" });
    const previousTitle = document.title;
    document.title = `${title} · Ava Lehner`;
    return () => {
      document.title = previousTitle;
    };
  }, [slug, title]);

  return (
    <article className={styles.post} ref={article}>
      <a href="#/blog">← all writings</a>
      <h1>{title}</h1>
      {post ? (
        <>
          {"sample" in post && post.sample && <em>sample post</em>}
          {post.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </>
      ) : (
        <p>There’s no writing at this address.</p>
      )}
    </article>
  );
}
