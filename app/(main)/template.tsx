/**
 * Re-mounts on every navigation (unlike the layout), so each page's content
 * eases in while the background flowers grow in again behind it.
 *
 * The fade is CSS, not JavaScript: it starts as soon as the page is painted
 * instead of waiting for the scripts to load, and it is short enough that a
 * page switch never reads as loading. Reduced motion turns it off (globals.css).
 */
export default function MainTemplate({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
