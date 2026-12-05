import React, { useState } from 'react';
import { PHOTOGRAPHER_PROFILE } from '../data/photos';
import { Mail, Copy, Check, Send, Phone, MessageCircle } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [phoneCopied, setPhoneCopied] = useState(false);
  const [showInquiryModal, setShowInquiryModal] = useState(false);
  const [sent, setSent] = useState(false);
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PHOTOGRAPHER_PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(PHOTOGRAPHER_PROFILE.phone);
    setPhoneCopied(true);
    setTimeout(() => setPhoneCopied(false), 2000);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setShowInquiryModal(false);
      setSent(false);
      setMessage('');
      setEmail('');
    }, 2000);
  };

  return (
    <section id="contact" className="w-full max-w-4xl mx-auto px-6 sm:px-8 py-16 sm:py-24 border-t border-black/10">
      <div className="max-w-xl space-y-4">
        <span className="text-[11px] font-mono uppercase tracking-widest text-black font-semibold">
          Contact & Inquiries
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-black tracking-tight leading-none">
          Get in Touch
        </h2>
        <p className="text-xs sm:text-sm text-neutral-500 font-sans leading-relaxed">
          Available for editorial assignments, commissions, and print inquiries.
        </p>

        <div className="pt-2 space-y-3">
          {/* Email row */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PHOTOGRAPHER_PROFILE.email}`}
              className="text-sm font-semibold font-display text-neutral-600 hover:text-neutral-900 hover:underline underline-offset-4 flex items-center gap-1.5"
            >
              <Mail className="w-4 h-4 text-neutral-500" />
              <span>{PHOTOGRAPHER_PROFILE.email}</span>
            </a>
            <button
              onClick={handleCopyEmail}
              id="copy-contact-email-btn"
              className="inline-flex items-center gap-1 text-[11px] font-mono font-medium px-2.5 py-1 rounded-full bg-black/10 text-black hover:bg-black/20 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3 text-black" />
                  <span className="text-black">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3 text-black" />
                  <span className="text-black">Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Contact Number row */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`tel:${PHOTOGRAPHER_PROFILE.phone}`}
              id="contact-phone-link"
              className="text-sm font-semibold font-display text-neutral-600 hover:text-neutral-900 hover:underline underline-offset-4 flex items-center gap-1.5"
            >
              <Phone className="w-4 h-4 text-neutral-500" />
              <span>+91 {PHOTOGRAPHER_PROFILE.phone}</span>
            </a>
            <button
              onClick={handleCopyPhone}
              id="copy-contact-phone-btn"
              className="inline-flex items-center gap-1 text-[11px] font-mono font-medium px-2.5 py-1 rounded-full bg-black/10 text-black hover:bg-black/20 transition-colors cursor-pointer"
            >
              {phoneCopied ? (
                <>
                  <Check className="w-3 h-3 text-black" />
                  <span className="text-black">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3 text-black" />
                  <span className="text-black">Copy</span>
                </>
              )}
            </button>
          </div>

          {/* WhatsApp Button */}
          <div className="pt-2">
            <a
              href="https://wa.me/qr/DTVR5LE3RBXBD1"
              target="_blank"
              rel="noopener noreferrer"
              id="contact-whatsapp-btn"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] active:scale-95 text-white text-xs sm:text-sm font-semibold shadow-sm hover:shadow transition-all duration-200 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-white fill-white" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Minimal Message Dialog */}
      {showInquiryModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-black/15 rounded-sm p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-black/10 pb-3">
              <h3 className="font-display font-bold text-base text-black">
                Direct Inquiry to Sushmita Dutta
              </h3>
              <button
                onClick={() => setShowInquiryModal(false)}
                className="text-xs text-black hover:opacity-70"
              >
                ✕
              </button>
            </div>

            {sent ? (
              <div className="py-6 text-center text-sm text-black font-semibold">
                Thank you! Your message has been sent directly to Sushmita Dutta.
              </div>
            ) : (
              <form onSubmit={handleSend} className="space-y-3">
                <div>
                  <label className="block text-[11px] font-mono text-black font-semibold uppercase tracking-wider mb-1">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="w-full bg-neutral-50 border border-neutral-300 rounded px-3 py-2 text-xs text-black placeholder:text-neutral-500 focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-black font-semibold uppercase tracking-wider mb-1">
                    Message / Project Details
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Briefly describe your project or inquiry..."
                    className="w-full bg-neutral-50 border border-neutral-300 rounded px-3 py-2 text-xs text-black placeholder:text-neutral-500 focus:outline-none focus:border-black"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowInquiryModal(false)}
                    className="px-3 py-1.5 rounded text-xs text-black hover:opacity-70"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-black text-white text-xs font-semibold hover:opacity-90 cursor-pointer"
                  >
                    <Send className="w-3 h-3" />
                    <span>Transmit</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
