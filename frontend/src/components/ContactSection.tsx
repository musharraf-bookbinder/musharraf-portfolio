import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, AlertCircle, RefreshCw, Mail, MapPin, Phone, ShieldCheck, Copy, Check, ExternalLink } from 'lucide-react';
import { sendContactRequest } from '../services/api';
import type { ContactResponse, ProfileInfo } from '../types';
import { LinkedinIcon } from './LinkedinIcon';
import { GithubIcon } from './GithubIcon';

interface ContactSectionProps {
  profile: ProfileInfo;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ profile }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Senior Full Stack .NET Opportunity',
    message: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<ContactResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const whatsappNumber = profile.phone.replace(/[^0-9]/g, '');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || formData.message.trim().length < 10) {
      setErrorMsg('Please provide your name, a valid email, and a message of at least 10 characters.');
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);

    try {
      const res = await sendContactRequest(formData);
      setResponse(res);
      setFormData({ name: '', email: '', subject: 'Senior Full Stack .NET Opportunity', message: '' });
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Failed to process API request. Please verify backend server state.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative z-10 border-t border-steel-800 bg-paper-950/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-left max-w-3xl mb-12 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-paper-900 border border-steel-700 font-mono text-xs text-copper-400">
            <Mail className="w-3.5 h-3.5" />
            <span>07 // DISPATCH COMMUNICATION PIPELINE</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Initialize <span className="text-copper-400">Dispatch</span>
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Send an authenticated REST request payload directly to Mohamed Musharraf's ASP.NET Core backend server.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="tactile-card p-6 rounded-xl border border-steel-800 space-y-5">
              <div>
                <h3 className="font-display text-lg font-bold text-white">Direct Contacts</h3>
                <p className="text-xs font-mono text-slate-400 mt-0.5">Available for Senior Full Stack & Lead Roles.</p>
              </div>

              <div className="space-y-3.5 font-mono text-xs">
                <div className="flex items-center justify-between gap-3 p-3 rounded bg-paper-950 border border-steel-800">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded bg-copper-500/10 flex items-center justify-center text-copper-400 shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-slate-400 uppercase tracking-wider">Email Address</div>
                      <a
                        href={`mailto:${profile.email}`}
                        className="text-copper-300 font-bold hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 rounded active:opacity-80 truncate block"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    data-cursor="COPY"
                    className="px-2.5 py-1.5 rounded bg-ink-900 hover:bg-ink-800 text-slate-300 hover:text-white border border-steel-700 text-xs font-mono flex items-center gap-1.5 shrink-0 transition-colors motion-reduce:transition-none active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 disabled:opacity-50"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-sage-400" />
                        <span className="text-sage-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-copper-400" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3 p-3 rounded bg-paper-950 border border-steel-800">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-ink-900 border border-steel-700 flex items-center justify-center text-blue-400 shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400 uppercase tracking-wider">Phone / WhatsApp</div>
                      <span className="text-slate-200 font-bold">{profile.phone}</span>
                    </div>
                  </div>
                  <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Chat on WhatsApp"
                    data-cursor="WHATSAPP"
                    className="px-2.5 py-1.5 rounded bg-sage-500/10 hover:bg-sage-500/20 text-sage-400 border border-sage-500/30 text-xs font-mono font-bold flex items-center gap-1 shrink-0 transition-colors motion-reduce:transition-none active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400"
                  >
                    <span>WhatsApp</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <div className="flex items-center gap-3 p-3 rounded bg-paper-950 border border-steel-800">
                  <div className="w-8 h-8 rounded bg-ink-900 border border-steel-700 flex items-center justify-center text-blue-400">
                    <LinkedinIcon className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 uppercase tracking-wider">LinkedIn Profile</div>
                    <a
                      href={profile.linkedInUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-400 font-bold hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 rounded active:opacity-80"
                    >
                      musharraf-bookbinder-b0a10b139
                    </a>
                  </div>
                </div>

                {profile.gitHubUrl && (
                  <div className="flex items-center gap-3 p-3 rounded bg-paper-950 border border-steel-800">
                    <div className="w-8 h-8 rounded bg-ink-900 border border-steel-700 flex items-center justify-center text-slate-200">
                      <GithubIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400 uppercase tracking-wider">GitHub Profile</div>
                      <a
                        href={profile.gitHubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-slate-200 font-bold hover:text-copper-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 rounded active:opacity-80"
                      >
                        musharraf-bookbinder
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-3 p-3 rounded bg-paper-950 border border-steel-800">
                  <div className="w-8 h-8 rounded bg-sage-500/10 flex items-center justify-center text-sage-400">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 uppercase tracking-wider">Location</div>
                    <span className="text-slate-200 font-bold">{profile.location}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="tactile-card p-6 sm:p-7 rounded-xl border border-steel-800 space-y-5">
              <div className="flex items-center justify-between border-b border-steel-800 pb-3.5 font-mono text-xs">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-sage-500/20 text-sage-400 font-bold">POST</span>
                  <span className="text-copper-400 font-bold">/api/contact</span>
                </div>
                <div className="flex items-center gap-1 text-slate-400">
                  <ShieldCheck className="w-3.5 h-3.5 text-sage-400" /> Active Schema Validation
                </div>
              </div>

              {response ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-5 rounded bg-sage-950/30 border border-sage-500/40 space-y-3.5"
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-sage-400 shrink-0" />
                    <div>
                      <h4 className="font-display text-base font-bold text-white">HTTP 201 Created</h4>
                      <p className="text-xs text-sage-300 font-mono">Ref TxID: #{response.transactionId}</p>
                    </div>
                  </div>

                  <p className="text-slate-300 text-xs leading-relaxed font-sans">{response.message}</p>

                  <div className="p-3 rounded bg-paper-950 font-mono text-xs text-slate-300 space-y-1">
                    <p><span className="text-slate-400">Status:</span> <span className="text-sage-400 font-bold">201 CREATED</span></p>
                    <p><span className="text-slate-400">Timestamp:</span> {response.timestamp}</p>
                    <p><span className="text-slate-400">Pipeline:</span> {response.processedBy}</p>
                  </div>

                  <button
                    onClick={() => setResponse(null)}
                    className="w-full py-2.5 rounded bg-paper-950 hover:bg-paper-900 text-slate-300 text-xs font-mono font-bold transition-all motion-reduce:transition-none border border-steel-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 active:scale-[0.98] disabled:opacity-50"
                  >
                    Send Another API Request
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
                  {errorMsg && (
                    <div className="p-3 rounded bg-ink-950 border border-red-500 text-red-300 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="contact-name" className="text-slate-400 uppercase tracking-wider">Sender Name *</label>
                      <input
                        id="contact-name"
                        aria-label="Sender Name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Technical Director"
                        className="w-full px-3.5 py-2.5 rounded bg-paper-950 border border-steel-800 text-white font-mono text-xs focus:outline-none focus:border-copper-500 focus-visible:ring-2 focus-visible:ring-copper-400 transition-colors motion-reduce:transition-none"
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="contact-email" className="text-slate-400 uppercase tracking-wider">Email Address *</label>
                      <input
                        id="contact-email"
                        aria-label="Email Address"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. recruiter@company.com"
                        className="w-full px-3.5 py-2.5 rounded bg-paper-950 border border-steel-800 text-white font-mono text-xs focus:outline-none focus:border-copper-500 focus-visible:ring-2 focus-visible:ring-copper-400 transition-colors motion-reduce:transition-none"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="contact-subject" className="text-slate-400 uppercase tracking-wider">Subject</label>
                    <input
                      id="contact-subject"
                      aria-label="Subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. Senior Full Stack .NET Opportunity"
                      className="w-full px-3.5 py-2.5 rounded bg-paper-950 border border-steel-800 text-white font-mono text-xs focus:outline-none focus:border-copper-500 focus-visible:ring-2 focus-visible:ring-copper-400 transition-colors motion-reduce:transition-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="contact-message" className="text-slate-400 uppercase tracking-wider">Payload Message *</label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your message payload (minimum 10 characters)..."
                      className="w-full px-3.5 py-2.5 rounded bg-paper-950 border border-steel-800 text-white font-mono text-xs focus:outline-none focus:border-copper-500 focus-visible:ring-2 focus-visible:ring-copper-400 transition-colors motion-reduce:transition-none resize-none"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    data-cursor="DISPATCH"
                    className="w-full flex items-center justify-center gap-2 py-3 rounded bg-copper-500 hover:bg-copper-600 text-white font-mono font-bold text-xs uppercase tracking-wider transition-all motion-reduce:transition-none border border-copper-400/50 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Dispatching Payload...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>DISPATCH POST /api/contact</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
