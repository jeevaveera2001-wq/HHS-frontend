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
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [livePosts, setLivePosts] = useState([]);
  const [loadedFromApi, setLoadedFromApi] = useState(false);

  useEffect(() => {
    let active = true;
    getPublicBlogs({ limit: 200 })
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
        setLoadedFromApi(true);
      })
      .catch(() => {
        if (active) setLoadedFromApi(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const allPosts = useMemo(() => {
    const sourcePosts =
      loadedFromApi && livePosts.length > 0 ? livePosts : BLOG_POSTS;
    const seenIds = new Set();
    const seenTitles = new Set();
    const seenSnippets = new Set();
    const seenImages = new Set();
    const combined = [];

    for (const post of sourcePosts) {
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
  }, [livePosts, loadedFromApi]);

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
          <Link
            key={post.id}
            to={`/blog/${post.id}`}
            className="blog-card"
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <div className="blog-card-image">
              <img src={post.image} alt={post.title} loading="lazy" />
              <span className="blog-tag">{post.tag}</span>
            </div>
            <div className="blog-card-body">
              <h2>{post.title}</h2>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}

export default Blog;
