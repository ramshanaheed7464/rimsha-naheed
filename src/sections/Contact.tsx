import { useState, type FormEvent } from 'react';
import { ArrowRight, Mail, MapPin, CheckCircle, AlertCircle } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolio';
import { SectionTitle, SocialIcon } from '../components/ui';

type Status = 'idle' | 'sending' | 'success' | 'error';

const INPUT =
  'w-full bg-[#09090b] border border-[#27272a] rounded-lg px-4 py-2.5 text-[#fafafa] text-sm placeholder-[#3f3f46] focus:outline-none focus:border-[#6366f1] transition-colors duration-150';

function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');

    const data = Object.fromEntries(new FormData(e.currentTarget));

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (!res.ok) {
        setErrorMsg(json.error ?? 'Something went wrong. Please try again.');
        setStatus('error');
      } else {
        setStatus('success');
        (e.target as HTMLFormElement).reset();
      }
    } catch {
      setErrorMsg('Network error. Please check your connection and try again.');
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center gap-4">
        <div className="w-12 h-12 rounded-full bg-[#22c55e]/10 border border-[#22c55e]/20 flex items-center justify-center">
          <CheckCircle size={22} className="text-[#22c55e]" />
        </div>
        <div>
          <p className="text-[#fafafa] font-semibold mb-1">Message sent!</p>
          <p className="text-[#52525b] text-sm">I'll get back to you as soon as possible.</p>
        </div>
        <button
          onClick={() => setStatus('idle')}
          className="text-[#6366f1] text-sm hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="from_name" className="text-[#52525b] text-xs">Name</label>
          <input id="from_name" name="from_name" required placeholder="Jane Doe" className={INPUT} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="reply_to" className="text-[#52525b] text-xs">Email</label>
          <input id="reply_to" name="reply_to" type="email" required placeholder="jane@example.com" className={INPUT} />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="subject" className="text-[#52525b] text-xs">Subject</label>
        <input id="subject" name="subject" required placeholder="Project enquiry / Collaboration / Say hi" className={INPUT} />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-[#52525b] text-xs">Message</label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Tell me about your project or what you have in mind..."
          className={`${INPUT} resize-none`}
        />
      </div>

      {status === 'error' && (
        <div className="flex items-center gap-2 px-4 py-3 rounded-lg bg-red-500/5 border border-red-500/20 text-red-400 text-sm">
          <AlertCircle size={15} className="shrink-0" />
          {errorMsg}
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="self-start inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium bg-[#6366f1] hover:bg-[#4f46e5] text-white transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === 'sending' ? (
          <>
            <span className="w-3.5 h-3.5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
            Sending…
          </>
        ) : (
          <>
            Send message
            <ArrowRight size={14} />
          </>
        )}
      </button>
    </form>
  );
}

export function Contact() {
  return (
    <section id="contact" className="py-24 px-6 border-t border-[#27272a]">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-4">
            <SectionTitle
              eyebrow="Contact"
              heading="Let's work together."
              subheading="Have a project in mind or want to talk? I'm always open to interesting conversations."
            />

            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#18181b] border border-[#27272a] flex items-center justify-center shrink-0">
                  <Mail size={14} className="text-[#6366f1]" />
                </div>
                <a href={`mailto:${PROFILE.email}`} className="text-[#a1a1aa] text-sm hover:text-[#fafafa] transition-colors break-all">
                  {PROFILE.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#18181b] border border-[#27272a] flex items-center justify-center shrink-0">
                  <MapPin size={14} className="text-[#6366f1]" />
                </div>
                <span className="text-[#52525b] text-sm">{PROFILE.location}</span>
              </div>
            </div>

            <div className="flex gap-2 mt-8">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="w-8 h-8 rounded-lg bg-[#18181b] border border-[#27272a] flex items-center justify-center text-[#52525b] hover:text-[#a1a1aa] hover:border-[#3f3f46] transition-all duration-150"
                >
                  <SocialIcon name={link.icon} size={15} />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="bg-[#18181b] border border-[#27272a] rounded-xl p-6 md:p-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
