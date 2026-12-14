import BlogCard from "../components/BlogCard";
import Stats from "../components/StatsCard";
import { placeholderPosts } from "../data/placeholderPosts";
import styles from "./css/BlogPage.module.css";
import layout from "./css/PageLayout.module.css";

export default function BlogPage() {
  return (
    <div className={layout.page}>
      <div className={styles.blog}>
        <h1 className={layout.heading}>blog</h1>
        {placeholderPosts.map((post) => (
          <BlogCard key={post.title} {...post} />
        ))}
      </div>
      <Stats />
    </div>
  );
}
