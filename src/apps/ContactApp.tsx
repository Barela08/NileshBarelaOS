import React from 'react';
import { Mail, Phone, MessageCircle, Globe, GitBranch } from 'lucide-react';
import { HACKIFYPRO_PROFILE, PERSONAL_PROFILE } from '../data/profile';
import { InquiryForm } from '../components/InquiryForm';

export default function ContactApp() {
  return (
    <div className="p-5 sm:p-7 space-y-6 text-slate-800 dark:text-emerald-50">
      <div className="space-y-1.5">
        <h1 className="text-xl font-semibold text-slate-900 dark:text-white">Contact & Inquiries</h1>
        <p className="text-xs text-slate-500 dark:text-emerald-200/65">
          Connect directly with Nilesh Barela or the HackifyPro studio
        </p>
      </div>

      {/* Direct Channels Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <a
          href={`mailto:${PERSONAL_PROFILE.email}`}
          className="p-3.5 rounded-xl bg-slate-50 dark:bg-emerald-950/30 border border-slate-200 dark:border-emerald-500/15 hover:border-emerald-500/40 transition-colors"
        >
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-emerald-300/80 mb-1">
            <Mail className="w-3.5 h-3.5" />
            <span>Personal Email</span>
          </div>
          <p className="text-xs sm:text-sm font-medium text-slate-900 dark:text-white truncate">
            {PERSONAL_PROFILE.email}
          </p>
        </a>

        <a
          href={`mailto:${HACKIFYPRO_PROFILE.email}`}
          className="p-3.5 rounded-xl bg-slate-50 dark:bg-emerald-950/30 border border-slate-200 dark:border-emerald-500/15 hover:border-emerald-500/40 transition-colors"
        >
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-emerald-300/80 mb-1">
            <Mail className="w-3.5 h-3.5" />
            <span>HackifyPro Email</span>
          </div>
          <p className="text-xs sm:text-sm font-medium text-slate-900 dark:text-white truncate">
            {HACKIFYPRO_PROFILE.email}
          </p>
        </a>

        <a
          href={HACKIFYPRO_PROFILE.phoneHref}
          className="p-3.5 rounded-xl bg-slate-50 dark:bg-emerald-950/30 border border-slate-200 dark:border-emerald-500/15 hover:border-emerald-500/40 transition-colors"
        >
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-emerald-300/80 mb-1">
            <Phone className="w-3.5 h-3.5" />
            <span>Telephone</span>
          </div>
          <p className="text-xs sm:text-sm font-medium tabular-nums text-slate-900 dark:text-white">
            {HACKIFYPRO_PROFILE.phoneDisplay}
          </p>
        </a>
      </div>

      {/* External Quick Links */}
      <div className="flex flex-wrap items-center gap-2.5">
        <a
          href={HACKIFYPRO_PROFILE.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium transition-colors"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>WhatsApp Click-to-Chat</span>
        </a>
        <a
          href={PERSONAL_PROFILE.website}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-emerald-500/25 hover:bg-slate-100 dark:hover:bg-emerald-500/10 text-xs font-medium transition-colors"
        >
          <Globe className="w-3.5 h-3.5" />
          <span>nileshbarela.site</span>
        </a>
        <a
          href={PERSONAL_PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-emerald-500/25 hover:bg-slate-100 dark:hover:bg-emerald-500/10 text-xs font-medium transition-colors"
        >
          <GitBranch className="w-3.5 h-3.5" />
          <span>GitHub (@Barela08)</span>
        </a>
      </div>

      {/* Validated Inquiry Form */}
      <div className="pt-4 border-t border-slate-200 dark:border-emerald-500/15 space-y-3">
        <div>
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Send an Inquiry</h2>
          <p className="text-xs text-slate-500 dark:text-emerald-200/65">
            Protected by input validation and rate limiting.
          </p>
        </div>
        <InquiryForm source="contact-app" />
      </div>
    </div>
  );
}
