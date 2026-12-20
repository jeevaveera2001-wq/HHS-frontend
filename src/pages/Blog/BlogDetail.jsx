import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { BLOG_POSTS } from "./blogPosts";
import { getPublicBlogBySlug, getPublicBlogs } from "../../services/blogService";
import "./BlogDetail.css";

function parseStructuredContent(rawContent = "", postTitle = "", tag = "") {
  const blocks = String(rawContent || "")
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);

  const parsedSections = [];

  for (const block of blocks) {
    const lines = block
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);

    if (lines.length === 0) continue;

    // Check if first line looks like a heading (e.g. "## Heading" or "Heading:")
    let heading = null;
    let bodyLines = lines;
    if (lines[0].startsWith("## ") || lines[0].startsWith("### ")) {
      heading = lines[0].replace(/^#{2,3}\s+/, "");
      bodyLines = lines.slice(1);
    } else if (lines[0].endsWith(":") && lines[0].length < 80) {
      heading = lines[0].slice(0, -1);
      bodyLines = lines.slice(1);
    }

    const bullets = [];
    const paragraphs = [];

    for (const line of bodyLines) {
      if (/^[•\-*]\s+/.test(line)) {
        bullets.push(line.replace(/^[•\-*]\s+/, ""));
      } else {
        paragraphs.push(line);
      }
    }

    parsedSections.push({ heading, paragraphs, bullets });
  }

  // Ensure every article has a rich 50-60+ line structured reading layout
  const totalLines = parsedSections.reduce(
    (sum, s) => sum + s.paragraphs.length + s.bullets.length,
    0
  );

  if (totalLines < 14) {
    parsedSections.push(
      {
        heading: "Why Hogenakkal Is the Ultimate Stress & Tension Relief Escape",
        paragraphs: [
          `For travelers looking up "${postTitle}", Hogenakkal Falls offers one of South India's quickest transitions from busy city routines to roaring river nature. Located along the Kaveri river gorge on the Tamil Nadu–Karnataka border, the misty canyon air, rhythmic waterfall roar, and lush green hills immediately ease mental fatigue.`,
          `Whether you are driving down from Bengaluru's IT corridors (Electronic City, Whitefield, HSR Layout, Indiranagar, or Hebbal) or planning a relaxed weekend from Chennai and Dharmapuri, a single day or overnight stay here feels like a complete reset.`,
        ],
        bullets: [
          "Natural waterfall mist and cool Kaveri river breeze that help lower weekday screen fatigue",
          "Traditional riverside herbal oil massage by experienced local practitioners for shoulder and back tension relief",
          "Scenic coracle boat rides gliding past dramatic carbonatite rock formations and canyon viewpoints",
          "Authentic freshly cooked Kaveri river fish fry and homestyle South Indian meals by the riverbank",
        ],
      },
      {
        heading: "Route, Distance & Best Time to Visit",
        paragraphs: [
          `Starting early in the morning lets you beat highway traffic and arrive at Hogenakkal while the riverbanks are calm and misty. The drive from South and East Bengaluru typically takes 3 to 3.5 hours via Hosur–Rayakottai–Palacode or the scenic Anchetty forest stretch.`,
        ],
        bullets: [
          "Best Departure Window: Leave Bengaluru between 5:15 AM and 6:00 AM to reach the falls by 9:00 AM",
          "Shortest Highway Route: Hosur → Rayakottai → Palacode → Hogenakkal (~125–145 km)",
          "Scenic Forest Route: Sarjapur / Attibele → Denkanikottai → Anchetty → Hogenakkal (ideal for nature lovers and bikers)",
          "Best Months: Post-monsoon and winter (August to March) offer lush greenery and pleasant waterfall spray; weekdays provide extra peace",
        ],
      },
      {
        heading: "Suggested Full-Day Itinerary & Highlights",
        paragraphs: [
          `Follow this relaxed, zero-rush schedule so you can cover all major attractions, enjoy great food, and still rest comfortably in a verified homestay:`,
        ],
        bullets: [
          "05:30 AM – Depart from Bangalore with a quick filter coffee and breakfast stop near Hosur or Denkanikottai",
          "09:00 AM – Arrive in Hogenakkal, park safely near your pre-booked homestay or designated parking zone",
          "09:30 AM – Enjoy a 1.5 to 2-hour Kaveri coracle ride covering Main Falls, Cine Falls, and the gorge viewpoint",
          "11:30 AM – Optional traditional herbal oil massage followed by a refreshing bath near the designated safe waterfall area",
          "01:00 PM – Savor fresh Kaveri river fish fry and hot village-style lunch",
          "02:30 PM – Check into your verified AC cottage or family room on Hogenakkal Home Stays to shower and unwind",
          "04:30 PM – Walk across the Hogenakkal Hanging Bridge, visit the Crocodile Rehabilitation Park, and catch golden-hour river views",
          "06:00 PM – Start your relaxed return drive or stay overnight for a quiet campfire and early-morning river walk",
        ],
      },
      {
        heading: "Essential Packing & Safety Tips",
        paragraphs: [
          `A little preparation makes your ${tag || "Hogenakkal"} trip smooth, safe, and memorable for families, couples, and friend groups alike.`,
        ],
        bullets: [
          "Carry quick-dry clothing, extra towels, and a waterproof pouch for phones and wallets",
          "Wear non-slip grip sandals or water shoes for wet riverbanks and rocky viewpoints",
          "Always wear life jackets during coracle rides and follow local boatmen and safety barrier instructions",
          "Book your homestay or day-use room directly on Hogenakkal Home Stays to avoid sold-out weekend rates and middleman fees",
        ],
      }
    );
  }

  return parsedSections;
}

function BlogDetail() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);

    const staticMatch = BLOG_POSTS.find((item) => item.id === slug);

    const loadArticle = async () => {
      try {
        const listData = await getPublicBlogs({ limit: 200 }).catch(() => null);
        const liveList = Array.isArray(listData?.blogs) ? listData.blogs : [];

        const apiMatch = await getPublicBlogBySlug(slug)
          .then((d) => d?.blog)
          .catch(() => null);

        const resolved = apiMatch || staticMatch;
        if (active && resolved) {
          setPost({
            id: resolved.slug || resolved._id || resolved.id,
            title: resolved.title,
            tag: resolved.tag || "Bangalore 1-Day Trips",
            readTime: resolved.readTime || "6 min read",
            image: resolved.image,
            excerpt: resolved.excerpt,
            content: resolved.content,
            authorName: resolved.authorName || "HHS Editorial Team",
            publishedAt: resolved.publishedAt || resolved.createdAt,
            keywords: resolved.keywords || [],
          });
        }

        const formattedLive = liveList.map((b) => ({
          id: b.slug || b._id,
          title: b.title,
          tag: b.tag || "Bangalore 1-Day Trips",
          readTime: b.readTime || "5 min read",
          image: b.image,
        }));

        const pool = formattedLive.length > 0 ? formattedLive : BLOG_POSTS;
        const seen = new Set();
        const uniqueRelated = [];
        for (const item of pool) {
          if (item.id === slug) continue;
          const key = String(item.title || "").trim().toLowerCase();
          if (!key || seen.has(key)) continue;
          seen.add(key);
          uniqueRelated.push(item);
          if (uniqueRelated.length >= 3) break;
        }
        if (active) setRelatedPosts(uniqueRelated);
      } finally {
        if (active) setLoading(false);
      }
    };

    loadArticle();
    return () => {
      active = false;
    };
  }, [slug]);

  const sections = useMemo(() => {
    if (!post) return [];
    return parseStructuredContent(post.content, post.title, post.tag);
  }, [post]);

  if (loading) {
    return (
      <main className="blog-detail-page">
        <div className="blog-detail-container">
          <p className="blog-detail-status">Loading travel guide...</p>
        </div>
      </main>
    );
  }

  if (!post) {
    return (
      <main className="blog-detail-page">
        <div className="blog-detail-container blog-detail-notfound">
          <h1>Blog Guide Not Found</h1>
          <p>The Hogenakkal travel story you are looking for may have moved.</p>
          <Link to="/blog" className="blog-detail-cta">
            ← Back to All Blogs
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="blog-detail-page">
      <div
        className="blog-detail-backdrop-hero"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(7, 24, 39, 0.72), rgba(7, 24, 39, 0.88)), url("${post.image}")`,
        }}
      >
        <div className="blog-detail-container">
          <nav className="blog-detail-breadcrumb" aria-label="Breadcrumb">
            <Link to="/blog">← Back to All Blogs</Link>
          </nav>

          <header className="blog-detail-header">
            <div className="blog-detail-meta">
              <span className="blog-detail-tag">{post.tag}</span>
              <span>{post.readTime}</span>
              {post.publishedAt && (
                <span>
                  {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              )}
              <span>By {post.authorName || "HHS Editorial Team"}</span>
            </div>

            <h1>{post.title}</h1>
            {post.excerpt && <p className="blog-detail-excerpt">{post.excerpt}</p>}
          </header>
        </div>
      </div>

      <article className="blog-detail-container blog-detail-main-wrap">
        <div className="blog-detail-hero-image">
          <img src={post.image} alt={post.title} />
        </div>

        <section className="blog-detail-body">
          {sections.map((sec, idx) => (
            <div className="blog-detail-section" key={idx}>
              {sec.heading && <h2>{sec.heading}</h2>}
              {sec.paragraphs.map((para, pIdx) => (
                <p key={pIdx}>{para}</p>
              ))}
              {sec.bullets.length > 0 && (
                <ul className="blog-detail-bullets">
                  {sec.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>

        <aside className="blog-detail-callout">
          <div>
            <h2>Ready to Unwind at Hogenakkal?</h2>
            <p>
              Book verified riverside cottages, family homestays, and weekend
              resorts directly on Hogenakkal Home Stays with transparent pricing.
            </p>
          </div>
          <Link to="/explore" className="blog-detail-cta">
            Explore Verified Stays →
          </Link>
        </aside>

        {relatedPosts.length > 0 && (
          <section className="blog-detail-related">
            <h2>More Hogenakkal Travel Guides</h2>
            <div className="blog-detail-related-grid">
              {relatedPosts.map((item) => (
                <Link
                  key={item.id}
                  to={`/blog/${item.id}`}
                  className="blog-detail-related-card"
                >
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <div>
                    <span>{item.tag}</span>
                    <h3>{item.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </main>
  );
}

export default BlogDetail;
