import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';

export function NotFoundPage() {
  return (
    <div className="h-[calc(100vh-3.5rem)] flex flex-col items-center justify-center gap-4">
      <h1 className="font-heading text-4xl text-accent">404</h1>
      <p className="text-text-muted">Az oldal nem talalhato.</p>
      <Link to="/">
        <Button variant="secondary">Vissza a terkephez</Button>
      </Link>
    </div>
  );
}
