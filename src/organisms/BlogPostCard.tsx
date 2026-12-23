import { Link } from "react-router-dom";
import "./BlogPostCard.css";

interface BlogPostCardProps {
  id: string;
  image: string;
  title: string;
  category: string;
  index?: number;
}

export function BlogPostCard({ id, title, category, index }: BlogPostCardProps) {
  return (
    <article className="blog-card">
      <Link to={`/blog/${id}`} className="blog-card-link">
        {typeof index === "number" && (
          <span className="blog-card-index">{String(index + 1).padStart(2, "0")}</span>
        )}
        <span className="blog-card-body">
          <h2 className="blog-card-title">{title}</h2>
          <span className="blog-card-category">#{category}</span>
        </span>
        <span className="blog-card-more">read →</span>
      </Link>
    </article>
  );
}
