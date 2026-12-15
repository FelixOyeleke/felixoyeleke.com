import Link from "next/link";
import { publications, site, workInProgress } from "@/lib/content";

/* A drawn stack of paper pages with a venue label, after the paper thumbnails on research sites.
   Decorative only: the entry's text carries the information. */
function PaperThumb({ label, title }: { label: string; title: string }) {
  return (
    <div className="paper-thumb" aria-hidden="true">
      <span className="paper-sheet paper-sheet--back" />
      <span className="paper-sheet paper-sheet--mid" />
      <span className="paper-sheet paper-sheet--front">
        <span className="paper-title">{title}</span>
        <span className="paper-lines" />
      </span>
      <span className="paper-label">{label}</span>
    </div>
  );
}

/* Shared by the home page and the Research page so both always list the same entries. */
export function PublicationList() {
  return (
    <>
      <ol className="pub-list">
        {publications.map((pub) => (
          <li key={pub.title}>
            <PaperThumb label={pub.label} title={pub.title} />
            <div className="pub-body">
              <span className="pub-meta">
                {pub.year} · {pub.type}
              </span>
              <h3 className="pub-title">{pub.title}</h3>
              <p className="pub-authors">
                {pub.authors.map((author, i) => (
                  <span key={author}>
                    {i > 0 && ", "}
                    {author === site.name ? <strong>{author}</strong> : author}
                  </span>
                ))}
              </p>
              <p className="pub-venue">
                <em>{pub.venue}</em>
              </p>
              {pub.links.length > 0 && (
                <p className="pub-links">
                  {pub.links.map((link) =>
                    link.href.startsWith("/") ? (
                      <Link key={link.label} href={link.href}>
                        {link.label}
                      </Link>
                    ) : (
                      <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                        {link.label}
                      </a>
                    ),
                  )}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
      <h3 className="pub-subhead">In progress</h3>
      <ol className="pub-list pub-list--wip">
        {workInProgress.map((paper) => (
          <li key={paper.title}>
            <PaperThumb label={paper.label} title={paper.title} />
            <div className="pub-body">
              <span className="pub-meta pub-status">{paper.status}</span>
              <h4 className="pub-title">{paper.title}</h4>
              <p className="pub-authors">{paper.summary}</p>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
