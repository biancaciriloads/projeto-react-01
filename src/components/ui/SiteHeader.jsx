import Brand from './Brand';

export default function SiteHeader({ note, children }) {
  return (
    <header className="site-header page-width">
      <Brand />
      {children || (note && <span className="header-note">{note}</span>)}
    </header>
  );
}
