import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { BLOG_POSTS } from "./blogPosts";
import "./Blog.css";

const BLOG_CATEGORIES = [
  "All",
  "Bangalore 1-Day Trips",
  "Chennai Getaways",
  "Stays & Resorts",
  "Experiences & Food",
];

function Blog() {
  const [activePost, setActivePost] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPosts = useMemo(() => {
    if (selectedCategory === "All") return BLOG_POSTS;
    return BLOG_POSTS.filter((post) => post.tag === selectedCategory);
  }, [selectedCategory]);

  return (
    <main className="blog-page">
      <section className="blog-hero">
        <span>Hogenakkal Travel Journal · {BLOG_POSTS.length} Guides</span>
        <h1>Stories &amp; Travel Guides</h1>
        <p className="blog-hero-sub">
          Curated 1-day chill itineraries for Bangalore IT pros, Chennai weekend
          getaways, and verified Hogenakkal stay guides.
        </p>

        <div className="blog-filter-row" role="tablist" aria-label="Blog categories">
          {BLOG_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              className={`blog-filter-chip${selectedCategory === category ? " active" : ""}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <section className="blog-grid">
        {filteredPosts.map((post) => (
          <article
            key={post.id}
            className="blog-card"
            onClick={() => setActivePost(post)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") setActivePost(post);
            }}
          >
            <div className="blog-card-image">
              <img src={post.image} alt={post.title} loading="lazy" />
              <span className="blog-tag">{post.tag}</span>
            </div>
            <div className="blog-card-body">
              <h2>{post.title}</h2>
            </div>
          </article>
        ))}
      </section>

      {activePost && (
        <div
          className="blog-modal-backdrop"
          onClick={() => setActivePost(null)}
          role="presentation"
        >
          <article
            className="blog-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={activePost.image} alt={activePost.title} />
            <div className="blog-modal-content">
              <div className="blog-card-meta">
                <span className="blog-tag">{activePost.tag}</span>
                <span className="blog-read-time">{activePost.readTime}</span>
              </div>
              <h2>{activePost.title}</h2>
              <p>{activePost.content}</p>
              <div className="blog-modal-actions">
                <Link to="/explore" className="blog-cta">
                  Explore Stays →
                </Link>
                <button
                  type="button"
                  className="blog-close-btn"
                  onClick={() => setActivePost(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </article>
        </div>
      )}
    </main>
  );
}

export default Blog;
