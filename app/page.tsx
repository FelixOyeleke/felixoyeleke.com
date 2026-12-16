import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { BlogCard } from "@/components/BlogCard";
import { CardGo, Icon } from "@/components/Icon";
import { Subscribe } from "@/components/Subscribe";
import { NoteCard } from "@/components/NoteCard";
import { PublicationList } from "@/components/PublicationList";
import { GitHubActivity } from "@/components/GitHubActivity";
import { building, interests, noteTopics, publishedPosts } from "@/lib/content";

// Metadata only: the canonical URL for the home page (the layout's RSS link is kept alongside it).
export const metadata = { alternates: { canonical: "/", types: { "application/rss+xml": "/blog/rss.xml" } } };

function TileLink({ href, external, className, children }: { href: string; external?: boolean; className: string; children: React.ReactNode }) {
  return external ? (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  ) : (
    <Link className={className} href={href}>
      {children}
    </Link>
  );
}

export default function HomePage() {
  const published = publishedPosts;

  return (
    <main id="top" className="hub">
      <section className="hub-intro" aria-labelledby="hero-title">
        <img className="hub-photo" src="/images/felix.webp" width={112} height={112} alt="Felix Oyeleke" />
        <h1 className="hub-headline" id="hero-title">
          I lead technical programs and projects, and build AI that turns geospatial data into decisions.
        </h1>
        <p>
          I’m an Ocean Data Specialist at the Marine Institute, building computer vision models for imagery and sensor
          data. Before that I ran offshore survey programs for Shell, ExxonMobil and Chevron and interpreted
          seabed data for Equinor’s offshore wind portfolio. I also build{" "}
          <Link href="/projects/dolphin-explorer">Dolphin Explorer</Link>, marine survey software, and{" "}
          <Link href="/projects/st-johns-properties">St. John’s Properties</Link>, a real estate data platform, and I’m
          completing an MBA at{" "}
          <a
            href="https://www.mun.ca/business/graduate/master-of-business-administration-mba/"
            target="_blank"
            rel="noreferrer"
          >
            Memorial University
          </a>
          . PMP-certified.
        </p>
        <ul className="tag-list hub-tags" aria-label="Focus areas">
          {[
            "Geospatial AI",
            "Program leadership",
            "Project Management Professional (PMP)",
            "MBA candidate",
          ].map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <p className="hub-actions">
          <Link className="button-link" href="/about#contact">
            Work with me
          </Link>
          <Link className="section-link" href="/about">
            More about me <span aria-hidden="true">›</span>
          </Link>
        </p>
      </section>

      <section className="hub-section hub-interests" aria-labelledby="interests-title">
        <div className="hub-section-heading">
          <h2 className="hub-label" id="interests-title">
            Interests
          </h2>
          <p>What I work on and think about.</p>
        </div>
        <ul className="interest-grid">
          {interests.map((item, i) => (
            <li key={item.title}>
              <span className="interest-media">
                <img
                  className="interest-image"
                  src={item.image}
                  srcSet={item.image.endsWith(".webp") ? `${item.image.replace(".webp", "-240.webp")} 240w, ${item.image} 480w` : undefined}
                  sizes="(max-width: 734px) 45vw, 230px"
                  alt={item.alt}
                  width={480}
                  height={480}
                  loading="lazy"
                  decoding="async"
                />
                <span className="interest-index" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </span>
              <span className="interest-title">{item.title}</span>
              <span className="interest-line">{item.line}</span>
            </li>
          ))}
        </ul>
        <Link className="section-link hub-more" href="/research">
          Research <span aria-hidden="true">›</span>
        </Link>
      </section>

      <section className="hub-section hub-publications" aria-labelledby="publications-title">
        <div className="hub-section-heading">
          <h2 className="hub-label" id="publications-title">
            Publications
          </h2>
          <p>Papers, posters and talks.</p>
        </div>
        <PublicationList />
      </section>

      <section className="hub-section hub-building" aria-labelledby="building-title">
        <div className="hub-section-heading">
          <h2 className="hub-label" id="building-title">
            Building
          </h2>
          <p>Products, tools and systems I’m actively making.</p>
        </div>
        <div className="hub-grid">
          {building.map((item) => (
            <TileLink key={item.title} className="hub-tile" href={item.href} external={item.external}>
              <span className="hub-tile-head">
                {item.logo ? (
                  <BrandMark logo={item.logo} />
                ) : (
                  <span className="tile-icon">
                    <Icon name={item.icon} size={28} />
                  </span>
                )}
                <CardGo external={item.external} />
              </span>
              <span className="hub-tile-kicker">{item.label}</span>
              <span className="hub-title">{item.title}</span>
              <span className="hub-line">{item.line}</span>
              {item.external && <span className="sr-only"> (opens in a new tab)</span>}
            </TileLink>
          ))}
        </div>
      </section>

      {published.length > 0 && (
        <section className="hub-section hub-blog" aria-labelledby="blog-title">
          <div className="hub-section-heading">
            <h2 className="hub-label" id="blog-title">
              Blog
            </h2>
            <p>Notes from the work behind the work.</p>
          </div>
          <div className="hub-list">
            {published.slice(0, 3).map((post) => (
              <BlogCard post={post} key={post.title} />
            ))}
          </div>
          <Link className="section-link hub-more" href="/blog">
            All posts <span aria-hidden="true">›</span>
          </Link>
        </section>
      )}

      <section className="hub-section hub-notes" aria-labelledby="notes-title">
        <div className="hub-section-heading">
          <h2 className="hub-label" id="notes-title">
            Notes
          </h2>
          <p>Technical experiments and systems I am documenting as I build.</p>
        </div>
        <div className="hub-notes-grid">
          {noteTopics.map((topic) => (
            <NoteCard topic={topic} key={topic.slug} />
          ))}
        </div>
        <Link className="section-link hub-more" href="/notes">
          All notes <span aria-hidden="true">›</span>
        </Link>
      </section>

      <GitHubActivity />

      <Subscribe
        title="Stay in the loop"
        text="An occasional email when I publish a new post, guide or project. Unsubscribe anytime."
      />
    </main>
  );
}
