import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { BLOG_POSTS } from "./blogPosts";
import { getPublicBlogs } from "../../services/blogService";
import "./Blog.css";

const BLOG_CATEGORIES = [
  "All",
  "Bangalore 1-Day Trips",
  "Stress Relief & Wellness",
  "Weekend Tours",
  "Chennai Getaways",
  "Stays & Resorts",
  "Experiences & Food",
];

function Blog() {
  const [activePost, setActivePost] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [livePosts, setLivePosts] = useState([]);

  useEffect(() => {
    let active = true;
    getPublicBlogs({ limit: 50 })
      .then((data) => {
        if (!active) return;
        const rows = Array.isArray(data?.blogs) ? data.blogs : [];
        setLivePosts(
          rows.map((post) => ({
            id: post.slug || post._id,
            title: post.title,
            tag: post.tag || "Bangalore 1-Day Trips",
            readTime: post.readTime || "4 min read",
            image: post.image,
            content: post.content,
            excerpt: post.excerpt,
          }))
        );
      })
      .catch(() => {
        // Fallback silently to static guides if backend is offline
      });

    return () => {
      active = false;
    };
  }, []);

  const allPosts = useMemo(() => {
    const seenIds = new Set();
    const seenTitles = new Set();
    const seenSnippets = new Set();
    const seenImages = new Set();
    const combined = [];

    for (const post of [...livePosts, ...BLOG_POSTS]) {
      const idKey = String(post.id || "").trim().toLowerCase();
      const titleKey = String(post.title || "").trim().toLowerCase();
      const imageKey = String(post.image || "").trim().toLowerCase();
      const snippetKey = String(post.content || "")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 120)
        .toLowerCase();

      if (!titleKey) continue;
      if (idKey && seenIds.has(idKey)) continue;
      if (seenTitles.has(titleKey)) continue;
      if (snippetKey && seenSnippets.has(snippetKey)) continue;
      if (imageKey && seenImages.has(imageKey)) continue;

      if (idKey) seenIds.add(idKey);
      seenTitles.add(titleKey);
      if (snippetKey) seenSnippets.add(snippetKey);
      if (imageKey) seenImages.add(imageKey);
      combined.push(post);
    }

    return combined;
  }, [livePosts]);

  const filteredPosts = useMemo(() => {
    if (selectedCategory === "All") return allPosts;
    return allPosts.filter((post) => post.tag === selectedCategory);
  }, [allPosts, selectedCategory]);

  return (
    <main className="blog-page">
      <section className="blog-hero">
        <span>Hogenakkal Travel Journal · {allPosts.length} Guides</span>
        <h1>Stories &amp; Travel Guides</h1>
        <p className="blog-hero-sub">
          Curated 1-day chill itineraries for Bangalore IT pros, stress-relief
          waterfall escapes, Chennai weekend getaways, and verified Hogenakkal
          stay guides.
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
              <p style={{ whiteSpace: "pre-line" }}>{activePost.content}</p>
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
