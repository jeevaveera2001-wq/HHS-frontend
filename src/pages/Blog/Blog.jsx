import { useState } from "react";
import { Link } from "react-router-dom";
import hogenakkalFallsImg from "../../assets/images/hogenakkal-falls.jpg";
import coracleImg from "../../assets/images/Coracleride.jpg";
import metturDamImg from "../../assets/images/metturdam.jpg";
import "./Blog.css";

const BLOG_POSTS = [
  {
    id: "best-time-hogenakkal",
    tag: "Travel Guide",
    title: "Best Time to Visit Hogenakkal Falls & Book Stays",
    image: hogenakkalFallsImg,
    readTime: "4 min read",
    content:
      "The ideal time to visit Hogenakkal Falls is from October to March when the Kaveri River flows steadily with pleasant weather. Booking your homestay or riverside resort early ensures easy access to morning coracle rides and waterfall viewpoints.",
  },
  {
    id: "coracle-crocodile-park",
    tag: "Experiences",
    title: "Coracle Boating & Crocodile Park Day Plan",
    image: coracleImg,
    readTime: "5 min read",
    content:
      "Start your morning with a traditional Parisal coracle ride through the Kaveri gorge, followed by a visit to the Hogenakkal Crocodile Park and hanging bridge. Most verified stays can help arrange licensed boatmen.",
  },
  {
    id: "local-fish-fry-food",
    tag: "Local Cuisine",
    title: "Authentic Hogenakkal Fish Fry & Village Meals",
    image: metturDamImg,
    readTime: "3 min read",
    content:
      "Hogenakkal is famous for freshly caught Kaveri River fish marinated in local spices and fried riverside, alongside traditional South Indian plantain-leaf meals prepared by local hosts.",
  },
  {
    id: "packages-coming-soon",
    tag: "Packages Update",
    title: "All-Inclusive Hogenakkal Packages Coming Soon",
    image:
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=900",
    readTime: "2 min read",
    content:
      "Exciting updates are on the way: curated Hogenakkal packages combining verified stays, local food, coracle rides, Crocodile Park access, and online entry tickets.",
  },
];

function Blog() {
  const [activePost, setActivePost] = useState(null);

  return (
    <main className="blog-page">
      <section className="blog-hero">
        <span>Hogenakkal Travel Journal</span>
        <h1>Stories &amp; Travel Guides</h1>
      </section>

      <section className="blog-grid">
        {BLOG_POSTS.map((post) => (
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
