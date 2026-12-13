import { Link } from "react-router-dom";
import "./Blog.css";

const BLOG_POSTS = [
  {
    id: "best-time-hogenakkal",
    tag: "Travel Guide",
    title: "Best Time to Visit Hogenakkal Falls & Book Riverside Stays",
    excerpt:
      "Plan your Kaveri River getaway around monsoon and post-monsoon flows (October to March), coracle timings, and early homestay reservations.",
    readTime: "4 min read",
  },
  {
    id: "coracle-crocodile-park",
    tag: "Experiences",
    title: "Coracle Boating, Oil Massage & Crocodile Park: Complete Day Plan",
    excerpt:
      "Everything you need to know about traditional Parisal boat rides, herbal riverfront massages, and family visits to the Hogenakkal Crocodile Park.",
    readTime: "5 min read",
  },
  {
    id: "local-fish-fry-food",
    tag: "Local Cuisine",
    title: "Authentic Hogenakkal Fish Fry & Home-Cooked Village Meals",
    excerpt:
      "Discover where to enjoy freshly caught Kaveri River fish fry and traditional Tamil Nadu plantain-leaf meals near your homestay.",
    readTime: "3 min read",
  },
  {
    id: "packages-coming-soon",
    tag: "Packages Update",
    title: "Exciting All-Inclusive Hogenakkal Packages Coming Soon",
    excerpt:
      "We are preparing curated bundles combining stay, local food, coracle rides, Crocodile Park access, and online entry tickets.",
    readTime: "2 min read",
  },
];

function Blog() {
  return (
    <main className="blog-page">
      <section className="blog-hero">
        <span>Hogenakkal Travel Journal</span>
        <h1>Stories, Guides &amp; Local Stay Tips</h1>
        <p>
          Explore curated travel guides for Hogenakkal Falls, Kaveri River
          coracle rides, local food, and upcoming all-inclusive packages.
        </p>
      </section>

      <section className="blog-grid">
        {BLOG_POSTS.map((post) => (
          <article key={post.id} className="blog-card">
            <div className="blog-card-meta">
              <span className="blog-tag">{post.tag}</span>
              <span className="blog-read-time">{post.readTime}</span>
            </div>
            <h2>{post.title}</h2>
            <p>{post.excerpt}</p>
            <Link to="/explore" className="blog-cta">
              Explore Stays →
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}

export default Blog;
