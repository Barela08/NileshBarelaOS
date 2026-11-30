import React, { useState } from 'react';
import { Mail, Phone, MessageCircle, ArrowRight, Layers } from 'lucide-react';
import { HACKIFYPRO_PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { InquiryForm } from '../components/InquiryForm';
import { useOS } from '../context/OSContext';

export default function HackifyProApp() {
  const { openApp } = useOS();
  const [activeTab, setActiveTab] = useState<'overview' | 'services' | 'inquire'>('overview');

  return (
    <div className="flex flex-col h-full text-slate-800 dark:text-emerald-50">
      {/* Studio Top Bar */}
      <div className="px-5 py-4 border-b border-slate-200 dark:border-emerald-500/15 flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div>
          <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
            Founded by {HACKIFYPRO_PROFILE.founder}
          </p>
          <h1 className="text-xl font-semibold text-slate-900 dark:text-white">
            {HACKIFYPRO_PROFILE.brand}
          </h1>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-emerald-950/50">
          {(['overview', 'services', 'inquire'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md capitalize transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === tab
                  ? 'bg-white dark:bg-emerald-600 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-emerald-200/75 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab === 'inquire' ? 'Start Inquiry' : tab}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto os-scroll p-5 sm:p-6 space-y-6">
        {activeTab === 'overview' && (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white text-balance">
                    {HACKIFYPRO_PROFILE.tagline}
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-emerald-100/80">
                    {HACKIFYPRO_PROFILE.overview}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveTab('inquire')}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Request a Consultation</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href={HACKIFYPRO_PROFILE.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-cyan-500/35 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-800 dark:text-cyan-200 text-xs font-medium transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp Chat</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-xl overflow-hidden border border-slate-200 dark:border-emerald-500/20 bg-[#07140f] min-h-[190px]">
                <img
                  src="/src/assets/images/hackifypro_workspace_studio_1796072748040.jpg"
                  alt="HackifyPro software engineering workspace"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Direct Channels */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-200 dark:border-emerald-500/15">
              <a
                href={`mailto:${HACKIFYPRO_PROFILE.email}`}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-emerald-950/30 border border-slate-200 dark:border-emerald-500/15 hover:border-emerald-500/40 transition-colors"
              >
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-emerald-300/80 mb-1">
                  <Mail className="w-3.5 h-3.5" />
                  <span>Studio Email</span>
                </div>
                <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                  {HACKIFYPRO_PROFILE.email}
                </p>
              </a>

              <a
                href={HACKIFYPRO_PROFILE.phoneHref}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-emerald-950/30 border border-slate-200 dark:border-emerald-500/15 hover:border-emerald-500/40 transition-colors"
              >
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-emerald-300/80 mb-1">
                  <Phone className="w-3.5 h-3.5" />
                  <span>Phone</span>
                </div>
                <p className="text-sm font-medium tabular-nums text-slate-900 dark:text-white">
                  {HACKIFYPRO_PROFILE.phoneDisplay}
                </p>
              </a>

              <a
                href={HACKIFYPRO_PROFILE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-emerald-950/30 border border-slate-200 dark:border-emerald-500/15 hover:border-cyan-500/40 transition-colors"
              >
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-cyan-300/80 mb-1">
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </div>
                <p className="text-sm font-medium text-slate-900 dark:text-white">
                  Direct Business Chat
                </p>
              </a>
            </div>

            {/* Portfolio Connection */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Featured Software & Builds
                </h3>
                <button
                  type="button"
                  onClick={() => openApp('projects')}
                  className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Open Project Explorer</span>
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PROJECTS.slice(0, 4).map((proj) => (
                  <div
                    key={proj.id}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-emerald-950/25 border border-slate-200 dark:border-emerald-500/15"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-slate-900 dark:text-white">
                        {proj.name}
                      </span>
                      <span className="text-[11px] text-emerald-700 dark:text-emerald-300">
                        {proj.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600 dark:text-emerald-200/70">
                      {proj.tagline}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === 'services' && (
          <div className="space-y-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                Engineering Services
              </h2>
              <p className="text-xs text-slate-500 dark:text-emerald-200/65">
                Tailored software solutions built for real operational needs
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {HACKIFYPRO_PROFILE.services.map((svc, idx) => (
                <div
                  key={svc.id}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-emerald-950/30 border border-slate-200 dark:border-emerald-500/15 flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-1.5">
                    <p className="text-xs font-mono text-emerald-700 dark:text-emerald-400">
                      0{idx + 1}.
                    </p>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                      {svc.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-emerald-100/75">
                      {svc.summary}
                    </p>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-emerald-200/60 pt-2 border-t border-slate-200 dark:border-emerald-500/10">
                    {svc.deliverables.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'inquire' && (
          <div className="max-w-2xl space-y-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                HackifyPro Project Inquiry
              </h2>
              <p className="text-xs text-slate-500 dark:text-emerald-200/65">
                Share your requirements or connect directly via WhatsApp at {HACKIFYPRO_PROFILE.phoneDisplay}.
              </p>
            </div>
            <InquiryForm source="hackifypro-app" />
          </div>
        )}
      </div>
    </div>
  );
}
