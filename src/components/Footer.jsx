import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-ink-200 bg-ink-900 text-cream-100 mt-24">
      <div className="section py-16 grid md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-8 h-8 bg-cream-100 text-ink-900 font-display font-bold flex items-center justify-center">
              S
            </span>
            <span className="font-display text-2xl font-medium text-cream-50">Shiftro</span>
          </div>
          <p className="text-ink-200 max-w-md leading-relaxed">
            Live cohort-based learning for ambitious people.
            Small batches. Real mentors. Real outcomes.
          </p>
        </div>

        <div>
          <h4 className="eyebrow text-ochre-500 mb-4">Explore</h4>
          <ul className="space-y-2 font-sans">
            <li><Link to="/courses" className="text-cream-100 hover:text-ochre-500 transition-colors">Courses</Link></li>
            <li><Link to="/about" className="text-cream-100 hover:text-ochre-500 transition-colors">About</Link></li>
            <li><Link to="/contact" className="text-cream-100 hover:text-ochre-500 transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="eyebrow text-ochre-500 mb-4">Account</h4>
          <ul className="space-y-2 font-sans">
            <li><Link to="/login" className="text-cream-100 hover:text-ochre-500 transition-colors">Log in</Link></li>
            <li><Link to="/signup" className="text-cream-100 hover:text-ochre-500 transition-colors">Sign up</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ink-700">
        <div className="section py-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
          <p className="text-sm text-ink-300">
            © {new Date().getFullYear()} Shiftro. All rights reserved.
          </p>
          <p className="text-xs font-mono text-ink-400 tracking-wider uppercase">
            Built with care · Live cohorts · Real mentors
          </p>
        </div>
      </div>
    </footer>
  );
}
