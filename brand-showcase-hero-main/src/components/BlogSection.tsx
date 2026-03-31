import { useEffect, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image_url: string | null;
  published_at: string;
}

const fallback: BlogPost[] = [
  { id: "1", title: "15 Interior Design Tips to Know Before You Start", excerpt: "Designing a home is one of those experiences that stays with you. Every decision carries weight, and every detail becomes part of your story.", content: "", image_url: null, published_at: "2026-01-15T00:00:00Z" },
  { id: "2", title: "Space Saving Wardrobe Design Hacks for Small Homes", excerpt: "Modern urban homes have changed the way wardrobes are designed. No longer limited to bulky cabinets — smart systems do more with less.", content: "", image_url: null, published_at: "2026-01-08T00:00:00Z" },
  { id: "3", title: "Why Sliding Doors Are the Future of Modern Interiors", excerpt: "From minimal sliding systems to invisible ghost doors — the shift toward seamless, space-efficient design is here to stay.", content: "", image_url: null, published_at: "2025-12-20T00:00:00Z" },
];

const Reveal = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.12 });
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ transition: `opacity 0.8s ease ${delay}ms, transform 0.8s ease ${delay}ms`, opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(24px)" }}>
      {children}
    </div>
  );
};

const BlogSection = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from("blog_posts")
      .select("id, title, excerpt, content, image_url, published_at")
      .not("published_at", "is", null)
      .order("published_at", { ascending: false })
      .limit(3)
      .then(({ data, error }) => {
        if (error || !data || data.length === 0) {
          setPosts(fallback);
        } else {
          setPosts(data);
        }
        setLoading(false);
      });
  }, []);

  return (
    <section id="blog" className="py-24" style={{ background: "#f5f3ef" }}>
      <div className="container mx-auto px-6 md:px-16">

        <Reveal>
          <p className="text-xs tracking-[0.35em] uppercase text-[#879E82] mb-3 font-body">Journal</p>
          <h2 className="font-display font-light text-[#1a1a1a] mb-16 leading-tight" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", letterSpacing: "0.06em" }}>
            Latest <span style={{ color: "#879E82" }}>Insights</span>
          </h2>
        </Reveal>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="animate-pulse" style={{ height: 280, background: "#e8e4de", borderRadius: 4 }} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {posts.map((post, i) => (
              <Reveal key={post.id} delay={i * 100}>
                <article className="group flex flex-col h-full" style={{ borderTop: "1px solid #d8d4cc", paddingTop: "1.5rem" }}>
                  {/* Date */}
                  <p className="text-xs tracking-[0.25em] uppercase font-body mb-4" style={{ color: "#879E82" }}>
                    {new Date(post.published_at).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                  </p>

                  {/* Title */}
                  <h3 className="font-display font-light text-[#1a1a1a] mb-4 leading-snug flex-1" style={{ fontSize: "1.25rem", letterSpacing: "0.04em" }}>
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-[#6b6560] font-body text-sm leading-relaxed mb-6">
                    {post.excerpt}
                  </p>

                  {/* Read more */}
                  <div className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase font-body text-[#1a1a1a] group-hover:text-[#879E82] transition-colors">
                    Read More
                    <svg width="20" height="8" viewBox="0 0 20 8" fill="none" className="transition-transform duration-300 group-hover:translate-x-1">
                      <path d="M1 4h18M14 1l5 3-5 3" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};

export default BlogSection;
