import { BlogPostCard } from "../organisms/BlogPostCard";
import { blogPosts } from "../content/blog/constants";
import "./Blog.css";

export function Blog() {
  return (
    <div className="container">
      <header className="page-head">
        <p className="prompt">
          <span className="user">harrison@dev</span>:~$ ls blog/
        </p>
        <h1>Blog</h1>
        <p className="page-lead">
          Just some random thoughts and things I find interesting.
        </p>
      </header>

      <div className="blog-list">
        {blogPosts.map((post, index) => (
          <BlogPostCard key={post.id} {...post} index={index} />
        ))}
      </div>
    </div>
  );
}
