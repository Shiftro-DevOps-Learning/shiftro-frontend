import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="section py-24 max-w-2xl text-center">
      <p className="eyebrow mb-4">Error · 404</p>
      <h1 className="display-xl mb-6">Nothing here.</h1>
      <p className="text-lg text-ink-500 mb-8">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/" className="btn-primary">← Back home</Link>
    </div>
  );
}
