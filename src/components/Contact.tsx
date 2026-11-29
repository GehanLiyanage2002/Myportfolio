import React, { useState } from 'react';
import { getSocialIcon } from '../constants';
import { usePortfolio } from '../context/PortfolioContext';
import { Send, Copy, Check, MapPin, ArrowUpRight } from 'lucide-react';

interface ContactProps {
  onShowToast?: (message: string) => void;
}

export const Contact: React.FC<ContactProps> = ({ onShowToast }) => {
  const { data } = usePortfolio();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const emailAddress = data.profile.email;

  const copyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopiedEmail(true);
    onShowToast?.(`Copied ${emailAddress} to clipboard`);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      onShowToast?.('Please fill in your name, email, and message.');
      return;
    }

    const subjectLine = formData.subject.trim() || `Message from ${formData.name.trim()}`;
    const mailtoSubject = encodeURIComponent(subjectLine);
    const mailtoBody = encodeURIComponent(
      `Hi ${data.profile.name},\n\n${formData.message.trim()}\n\n---\nFrom: ${formData.name.trim()} (${formData.email.trim()})`
    );

    window.location.href = `mailto:${emailAddress}?subject=${mailtoSubject}&body=${mailtoBody}`;
  };

  return (
    <section className="space-y-8 animate-[var(--animate-fade-in)]">
      {/* Header */}
      <div className="max-w-2xl space-y-2">
        <p className="text-xs font-mono uppercase tracking-wider text-sky-700 dark:text-sky-400 font-medium">
          Contact
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 tracking-tight">
          Get in Touch
        </h1>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
          Open to DevOps and cloud internship opportunities, project collaborations, and technical discussions.
          Feel free to reach out directly by email or connect on any of the platforms below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Direct Contact & Profiles */}
        <div className="lg:col-span-5 space-y-6">
          {/* Direct Email Card */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 space-y-4">
            <div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 block">
                Direct Email
              </span>
              <p className="text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 font-mono break-all mt-1">
                {emailAddress}
              </p>
              {data.profile.location && (
                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mt-2">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                  <span>{data.profile.location}</span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={copyEmail}
                className="flex-1 py-2 px-3.5 rounded-lg bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-medium text-xs transition-colors inline-flex items-center justify-center gap-1.5"
              >
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copiedEmail ? 'Copied' : 'Copy Email'}</span>
              </button>

              <a
                href={`mailto:${emailAddress}`}
                className="flex-1 py-2 px-3.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 text-white dark:text-slate-900 font-medium text-xs transition-colors inline-flex items-center justify-center gap-1.5"
              >
                <span>Send Email</span>
                <Send className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Profiles List */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Online Profiles
            </h2>
            <div className="bg-white dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl divide-y divide-slate-100 dark:divide-slate-800/80">
              {data.socials
                .filter((l) => l.platform !== 'Email')
                .map((link, idx) => (
                  <a
                    key={link.id || idx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-3.5 flex items-center justify-between group hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors first:rounded-t-2xl last:rounded-b-2xl"
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-slate-500 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-100 transition-colors">
                        {getSocialIcon(link.platform, 'h-4 w-4')}
                      </div>
                      <div>
                        <span className="text-sm font-medium text-slate-900 dark:text-slate-100 block leading-none">
                          {link.name}
                        </span>
                        {link.handle && (
                          <span className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-1 block">
                            {link.handle}
                          </span>
                        )}
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200 transition-colors" />
                  </a>
                ))}
            </div>
          </div>
        </div>

        {/* Right Column: Clean Message Form */}
        <div className="lg:col-span-7">
          <div className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 space-y-5">
            <div>
              <h2 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100">
                Send a Message
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Fill out the form below to compose an email directly in your default mail client.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-sky-600 dark:focus:border-sky-400 transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-sky-600 dark:focus:border-sky-400 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Subject <span className="text-slate-400 font-normal">(optional)</span>
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="How can we work together?"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-sky-600 dark:focus:border-sky-400 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-sky-600 dark:focus:border-sky-400 transition-colors resize-y"
                />
              </div>

              <button
                type="submit"
                className="px-5 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 text-white dark:text-slate-900 font-medium text-xs sm:text-sm transition-colors inline-flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Compose Email</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
