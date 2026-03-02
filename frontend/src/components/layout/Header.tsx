import { Link } from 'react-router-dom';

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/85 backdrop-blur-sm border-b border-accent/20">
      <div className="flex items-center justify-between px-6 py-3">
        <Link to="/" className="font-heading text-xl text-accent hover:text-accent/80 transition-colors">
          Szekesfehervar
        </Link>
        <span className="text-text-muted text-sm font-body">
          Virtualis Varosnezet
        </span>
      </div>
    </header>
  );
}
