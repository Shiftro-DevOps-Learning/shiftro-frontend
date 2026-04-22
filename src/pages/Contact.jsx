import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    // In a real app this would POST to a contact endpoint or email service.
    // For v1, we just log and show a thank-you state.
    console.log('Contact form submission:', form);
    setSubmitted(true);
  }

  return (
    <div className="section py-16 max-w-4xl">
      <div className="grid md:grid-cols-2 gap-16">
        <div>
          <p className="eyebrow mb-4">Get in touch</p>
          <h1 className="display-lg mb-8">Talk to us.</h1>
          <p className="text-lg text-ink-500 leading-relaxed mb-8">
            Questions about a cohort? Want to teach one? Just want to say hello?
            Send a note — we read every message.
          </p>

          <div className="space-y-4 font-mono text-sm">
            <div>
              <p className="eyebrow mb-1">Email</p>
              <p className="text-ink-700">hello@shiftro.dev</p>
            </div>
            <div>
              <p className="eyebrow mb-1">Based in</p>
              <p className="text-ink-700">Bengaluru, India</p>
            </div>
          </div>
        </div>

        <div>
          {submitted ? (
            <div className="card border-ochre-500">
              <p className="eyebrow text-ochre-600 mb-3">Thanks for reaching out</p>
              <p className="text-ink-700 leading-relaxed">
                We've got your message. Someone will be in touch within a day or two.
              </p>
              <button
                onClick={() => { setSubmitted(false); setForm({ name: '', email: '', message: '' }); }}
                className="btn-ghost mt-4 p-0"
              >
                ← Send another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-mono uppercase tracking-widest text-ink-500 mb-2">
                  Your name
                </label>
                <input
                  type="text"
                  required
                  className="input"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase tracking-widest text-ink-500 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  required
                  className="input"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase tracking-widest text-ink-500 mb-2">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  className="input resize-none"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>
              <button type="submit" className="btn-primary w-full">Send message</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
