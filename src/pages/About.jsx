import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="section py-16 max-w-4xl">
      <p className="eyebrow mb-4">About Shiftro</p>
      <h1 className="display-lg mb-12">
        A school that actually
        <br />
        <span className="italic text-ochre-600">respects</span> your time.
      </h1>

      <div className="prose prose-lg max-w-none space-y-6 text-ink-700 leading-relaxed">
        <p className="text-xl border-l-2 border-ochre-500 pl-6 font-display italic font-light">
          Most online courses are corpses. We wanted to build something alive.
        </p>
        <p>
          Shiftro runs small, live cohorts. Every class is a video call, not a video file.
          Every mentor is someone who ships real work — not a content creator with
          a ring light and a course platform.
        </p>
        <p>
          We believe three things. Learning is social. Feedback has to be fast.
          And small groups beat large ones every time.
        </p>
        <p>
          That's the whole pitch. No certificates you can't use. No bootcamp-industrial
          theatrics. Just twelve weeks, a small room of motivated peers, and a mentor
          who's genuinely interested in whether you get it.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mt-16 py-12 border-y border-ink-200">
        <div>
          <p className="font-display text-5xl text-ochre-600 mb-2">30</p>
          <p className="text-sm text-ink-500 uppercase tracking-wider font-mono">Max per cohort</p>
        </div>
        <div>
          <p className="font-display text-5xl text-ochre-600 mb-2">12</p>
          <p className="text-sm text-ink-500 uppercase tracking-wider font-mono">Weeks of live sessions</p>
        </div>
        <div>
          <p className="font-display text-5xl text-ochre-600 mb-2">100%</p>
          <p className="text-sm text-ink-500 uppercase tracking-wider font-mono">Live · No recordings only</p>
        </div>
      </div>

      <div className="mt-16">
        <h2 className="display-md mb-6">Ready to see what we're teaching?</h2>
        <Link to="/courses" className="btn-primary">Browse courses</Link>
      </div>
    </div>
  );
}
