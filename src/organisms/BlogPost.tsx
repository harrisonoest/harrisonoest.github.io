import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { blogPosts } from "../content/blog/constants";
import "./BlogPost.css";

export function BlogPost() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [content, setContent] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const post = id ? blogPosts.find((post) => post.id === id) : null;

  useEffect(() => {
    if (!post) {
      navigate("/blog");
      return;
    }

    const loadBlogPost = async () => {
      try {
        const paths = [
          `${import.meta.env.BASE_URL || ""}/content/blog/${id}.md`,
          `/src/content/blog/${id}.md`,
          `/content/blog/${id}.md`,
        ];

        let content = null;
        let lastError = null;

        for (const path of paths) {
          try {
            const response = await fetch(path);
            if (response.ok) {
              content = await response.text();
              break;
            }
          } catch (error) {
            lastError = error;
          }
        }

        if (content) {
          setContent(content);
          setLoading(false);
        } else {
          throw lastError || new Error("Failed to load blog post from all paths");
        }
      } catch {
        setError("Failed to load blog post content. Please try again later.");
        setLoading(false);
      }
    };

    loadBlogPost();
  }, [id, navigate, post]);

  if (loading) {
    return (
      <div className="container">
        <div className="loader">Loading...</div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="container">
        <div className="blog-post-error">
          <p>{error || "Blog post not found"}</p>
          <button onClick={() => navigate("/blog")} className="button button--ghost">
            $ cd ../blog
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <article className="blog-post">
        <Link to="/blog" className="blog-post-back">
          ← all posts
        </Link>

        <header className="blog-post-header">
          <p className="prompt">
            <span className="user">harrison@dev</span>:~$ cat blog/{post.id}.md
          </p>
          <span className="blog-post-category">#{post.category}</span>
          <h1 className="blog-post-title">{post.title}</h1>
        </header>

        <div className="blog-post-content">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              h1: ({ children }) => <h2>{children}</h2>,
              img: ({ src, alt }) => (
                <img src={src} alt={alt ?? ""} loading="lazy" decoding="async" />
              ),
              pre: ({ children }) => <pre className="code-block">{children}</pre>,
              code: ({ className, children }) => (
                <code className={className ? `code-lang ${className}` : "inline-code"}>
                  {children}
                </code>
              ),
              a: ({ href, children }) => {
                const external = typeof href === "string" && href.startsWith("http");
                return (
                  <a
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                  >
                    {children}
                  </a>
                );
              },
            }}
          >
            {content}
          </ReactMarkdown>
        </div>

        <footer className="blog-post-footer">
          <Link to="/blog" className="button button--ghost">
            $ cd ../blog
          </Link>
        </footer>
      </article>
    </div>
  );
}
