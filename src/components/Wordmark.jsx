import "./Wordmark.css";

// The SIMON. wordmark — the brand mark used in the navbar, footer and hero.
// The full stop is a drawn amber dot (not a "." glyph) so it looks identical
// in every font and size, and can carry the brand gradient.
export default function Wordmark({ className = "", as: Tag = "span", ...rest }) {
  return (
    <Tag className={`wordmark ${className}`} {...rest}>
      <span className="wordmark-text">SIMON</span>
      <span className="wordmark-dot" aria-hidden="true" />
    </Tag>
  );
}
