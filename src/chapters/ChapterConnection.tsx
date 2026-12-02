import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Copy,
  Check,
  Globe,
  RotateCcw,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon, InstagramIcon } from '../components/SocialIcons';
import { Magnetic } from '../animations/Magnetic';
import { soundEngine } from '../cinematic/CinematicSoundEngine';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

interface ChapterConnectionProps {
  onReplayIntro?: () => void;
}

export const ChapterConnection: React.FC<ChapterConnectionProps> = ({ onReplayIntro }) => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Name is required.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!formData.subject.trim()) nextErrors.subject = 'Subject is required.';
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please include at least 10 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    soundEngine.playInteractionChime(780);

    const mailtoSubject = encodeURIComponent(`[Portfolio] ${formData.subject}`);
    const mailtoBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );

    setTimeout(() => {
      window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 350);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      soundEngine.playInteractionChime(880);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section
      id="connect"
      className="relative py-24 sm:py-32 overflow-hidden border-t border-white/10"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Closing Scene Header */}
        <div className="mb-14 sm:mb-20">
          <div className="text-[11px] font-mono uppercase tracking-[0.3em] text-red-500 mb-3">
            Chapter 06 · The Connection
          </div>
          <h2 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white uppercase leading-[0.95] max-w-4xl">
            Let&apos;s Build{' '}
            <span className="text-red-500">What&apos;s Next.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-zinc-400 max-w-xl font-light">
            {PERSONAL_INFO.availability}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Direct Transmission Channels */}
          <div className="lg:col-span-5 space-y-6">
            {/* Direct Email Box */}
            <div className="p-6 rounded-2xl bg-[#111115]/95 border border-white/10">
              <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-red-400 mb-2">
                Direct Channel
              </div>
              <div className="flex items-center justify-between gap-3">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="text-base sm:text-lg font-bold text-white hover:text-red-400 transition-colors truncate"
                >
                  {PERSONAL_INFO.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="p-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 hover:text-white transition-colors cursor-pointer flex-shrink-0"
                >
                  {copiedEmail ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
              <div className="mt-2 text-xs font-mono text-zinc-500">
                {copiedEmail ? 'Copied to clipboard' : PERSONAL_INFO.location}
              </div>
            </div>

            {/* Social & Venture Links */}
            <div className="p-6 rounded-2xl bg-[#111115]/95 border border-white/10 space-y-3">
              <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-zinc-500 mb-2">
                Digital Coordinates
              </div>

              {[
                {
                  label: 'GitHub',
                  handle: '@koulurishahid-dev',
                  href: PERSONAL_INFO.social.github,
                  icon: <GithubIcon className="w-4 h-4" />,
                },
                {
                  label: 'LinkedIn',
                  handle: 'Shahid Kouluri',
                  href: PERSONAL_INFO.social.linkedin,
                  icon: <LinkedinIcon className="w-4 h-4" />,
                },
                {
                  label: 'Instagram',
                  handle: '@itz_shahiddd.k',
                  href: PERSONAL_INFO.social.instagram,
                  icon: <InstagramIcon className="w-4 h-4" />,
                },
                {
                  label: 'SLRJ Digital',
                  handle: 'slrjdigital.in',
                  href: PERSONAL_INFO.social.slrjDigital,
                  icon: <Globe className="w-4 h-4 text-red-400" />,
                },
                {
                  label: 'Founder Profile',
                  handle: 'slrjdigital.in/founder',
                  href: PERSONAL_INFO.social.slrjFounder,
                  icon: <Mail className="w-4 h-4 text-red-400" />,
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/5 hover:border-red-500/35 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-zinc-300 group-hover:text-white transition-colors">
                      {item.icon}
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-white">{item.label}</div>
                      <div className="text-xs font-mono text-zinc-500">{item.handle}</div>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-zinc-500 group-hover:text-red-400 transition-colors" />
                </a>
              ))}
            </div>

            {/* Replay Intro Action */}
            {onReplayIntro && (
              <button
                type="button"
                onClick={onReplayIntro}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-white/[0.03] hover:bg-red-600/15 border border-white/10 hover:border-red-500/40 text-xs font-mono uppercase tracking-[0.2em] text-zinc-300 hover:text-white transition-all cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-red-500" />
                <span>Replay Cinematic Opening</span>
              </button>
            )}
          </div>

          {/* Right: Transmission Form */}
          <div className="lg:col-span-7">
            <motion.form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-10 rounded-2xl bg-[#111115]/95 border border-white/10 backdrop-blur-md space-y-5"
            >
              <div className="text-[11px] font-mono uppercase tracking-[0.25em] text-red-400">
                Send a Transmission
              </div>

              {isSubmitted && (
                <div className="p-4 rounded-xl bg-emerald-950/50 border border-emerald-500/35 text-emerald-300 text-sm flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                  <span>
                    Email client launched. You can also reach me directly at{' '}
                    <strong>{PERSONAL_INFO.email}</strong>.
                  </span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 focus:border-red-500 focus:outline-none text-sm text-white placeholder:text-zinc-600"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@domain.com"
                    className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 focus:border-red-500 focus:outline-none text-sm text-white placeholder:text-zinc-600"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Collaboration, Venture Inquiry, or Project"
                  className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 focus:border-red-500 focus:outline-none text-sm text-white placeholder:text-zinc-600"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                  Message
                </label>
                <textarea
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about what we can build together..."
                  className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 focus:border-red-500 focus:outline-none text-sm text-white placeholder:text-zinc-600 resize-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.message}
                  </p>
                )}
              </div>

              <Magnetic>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white font-semibold text-sm shadow-[0_0_24px_rgba(220,38,38,0.45)] transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Transmitting...' : 'Send Message'}</span>
                </button>
              </Magnetic>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
};
