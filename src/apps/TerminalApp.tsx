import React, { useEffect, useRef, useState } from 'react';
import { HACKIFYPRO_PROFILE, PERSONAL_PROFILE, SKILL_DOMAINS } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { useOS } from '../context/OSContext';
import type { AppId } from '../types/os';

interface TerminalLine {
  id: string;
  kind: 'command' | 'output' | 'accent' | 'error';
  text: string;
}

const COMMANDS = [
  'help',
  'whoami',
  'about',
  'projects',
  'skills',
  'hackifypro',
  'contact',
  'resume',
  'clear',
  'date',
  'time',
  'neofetch',
] as const;

export default function TerminalApp() {
  const { openApp, platform } = useOS();
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 'init-1',
      kind: 'accent',
      text: 'NILESH OS Portfolio Shell — Interactive Simulation',
    },
    {
      id: 'init-2',
      kind: 'output',
      text: 'Type "help" to view available commands, or click a suggestion below.',
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const typingTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  useEffect(() => {
    return () => {
      if (typingTimerRef.current) window.clearInterval(typingTimerRef.current);
    };
  }, []);

  const appendAnimatedLines = (entries: Omit<TerminalLine, 'id'>[]) => {
    if (typingTimerRef.current) {
      window.clearInterval(typingTimerRef.current);
      typingTimerRef.current = null;
    }
    let idx = 0;
    const pushNext = () => {
      if (idx >= entries.length) {
        if (typingTimerRef.current) {
          window.clearInterval(typingTimerRef.current);
          typingTimerRef.current = null;
        }
        return;
      }
      const item = entries[idx];
      idx += 1;
      setLines((prev) => [
        ...prev,
        { ...item, id: `line-${Date.now()}-${Math.random().toString(36).slice(2, 7)}` },
      ]);
    };
    pushNext();
    if (entries.length > 1) {
      typingTimerRef.current = window.setInterval(pushNext, 28);
    }
  };

  const runCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = parts[1]?.toLowerCase();

    setHistory((prev) => [trimmed, ...prev.slice(0, 49)]);
    setHistoryIndex(-1);
    setInput('');

    if (cmd === 'clear') {
      setLines([]);
      return;
    }

    const promptEcho: Omit<TerminalLine, 'id'> = {
      kind: 'command',
      text: `nilesh@nilesh-os:~$ ${trimmed}`,
    };

    const output: Omit<TerminalLine, 'id'>[] = [promptEcho];

    switch (cmd) {
      case 'help':
        output.push(
          { kind: 'accent', text: 'Available Portfolio Commands:' },
          { kind: 'output', text: '  help         List all supported terminal commands' },
          { kind: 'output', text: '  whoami       Display developer identity and role' },
          { kind: 'output', text: '  about        View Nilesh Barela biography & languages' },
          { kind: 'output', text: '  projects     List projects & repositories (add --open to launch UI)' },
          { kind: 'output', text: '  skills       List technical domains and tools' },
          { kind: 'output', text: '  hackifypro   Show HackifyPro studio services and contact' },
          { kind: 'output', text: '  contact      Print direct email, WhatsApp, and phone details' },
          { kind: 'output', text: '  resume       Display structured profile summary (add --open to launch)' },
          { kind: 'output', text: '  neofetch     Display NILESH OS runtime & device summary' },
          { kind: 'output', text: '  date / time  Show current local date or time' },
          { kind: 'output', text: '  clear        Clear terminal screen' }
        );
        break;

      case 'whoami':
        output.push(
          { kind: 'accent', text: `${PERSONAL_PROFILE.name}` },
          { kind: 'output', text: `Role: ${PERSONAL_PROFILE.role}` },
          { kind: 'output', text: `Web:  ${PERSONAL_PROFILE.website}` },
          { kind: 'output', text: `Git:  ${PERSONAL_PROFILE.github}` }
        );
        break;

      case 'about':
        output.push(
          { kind: 'accent', text: `About ${PERSONAL_PROFILE.name}` },
          { kind: 'output', text: PERSONAL_PROFILE.bio },
          { kind: 'output', text: `Interests: ${PERSONAL_PROFILE.interests.join(', ')}` },
          { kind: 'output', text: `Languages: ${PERSONAL_PROFILE.languages.join(', ')}` }
        );
        if (arg === '--open') openApp('about');
        break;

      case 'projects':
        output.push({ kind: 'accent', text: 'Projects & Repositories:' });
        PROJECTS.forEach((p) => {
          output.push({
            kind: 'output',
            text: `  • ${p.name} [${p.status}] — ${p.tagline}${p.githubUrl ? ` (${p.githubUrl})` : ''}`,
          });
        });
        if (arg === '--open') openApp('projects');
        break;

      case 'skills':
        output.push({ kind: 'accent', text: 'Skills & Technical Domains:' });
        SKILL_DOMAINS.forEach((d) => {
          output.push({
            kind: 'output',
            text: `  • ${d.name}: ${d.items.join(', ')}`,
          });
        });
        if (arg === '--open') openApp('skills');
        break;

      case 'hackifypro':
        output.push(
          { kind: 'accent', text: `${HACKIFYPRO_PROFILE.brand} — Founded by ${HACKIFYPRO_PROFILE.founder}` },
          { kind: 'output', text: HACKIFYPRO_PROFILE.overview },
          { kind: 'output', text: 'Services:' },
          ...HACKIFYPRO_PROFILE.services.map((s) => ({
            kind: 'output' as const,
            text: `  • ${s.title}`,
          })),
          {
            kind: 'output',
            text: `Contact: ${HACKIFYPRO_PROFILE.email} | ${HACKIFYPRO_PROFILE.phoneDisplay}`,
          }
        );
        if (arg === '--open') openApp('hackifypro');
        break;

      case 'contact':
        output.push(
          { kind: 'accent', text: 'Contact Channels:' },
          { kind: 'output', text: `  Personal Email:   ${PERSONAL_PROFILE.email}` },
          { kind: 'output', text: `  HackifyPro Email: ${HACKIFYPRO_PROFILE.email}` },
          { kind: 'output', text: `  Phone / WhatsApp: ${HACKIFYPRO_PROFILE.phoneDisplay}` },
          { kind: 'output', text: `  Website:          ${PERSONAL_PROFILE.website}` }
        );
        if (arg === '--open') openApp('contact');
        break;

      case 'resume':
        output.push(
          { kind: 'accent', text: `Resume / Profile — ${PERSONAL_PROFILE.name}` },
          { kind: 'output', text: `Role:      ${PERSONAL_PROFILE.role}` },
          { kind: 'output', text: `Venture:   ${HACKIFYPRO_PROFILE.brand} (Founder)` },
          { kind: 'output', text: `Domains:   ${PERSONAL_PROFILE.interests.join(', ')}` },
          { kind: 'output', text: `Languages: ${PERSONAL_PROFILE.languages.join(', ')}` },
          { kind: 'output', text: 'Tip: Run "resume --open" to open the printable Resume sheet.' }
        );
        if (arg === '--open') openApp('resume');
        break;

      case 'date':
        output.push({
          kind: 'output',
          text: new Date().toLocaleDateString(undefined, {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          }),
        });
        break;

      case 'time':
        output.push({
          kind: 'output',
          text: new Date().toLocaleTimeString(undefined, {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
          }),
        });
        break;

      case 'neofetch':
        output.push(
          { kind: 'accent', text: '      _   _ ___ _     _____ ____  _   _    ___  ____  ' },
          { kind: 'accent', text: '     | \\ | |_ _| |   | ____/ ___|| | | |  / _ \\/ ___| ' },
          { kind: 'accent', text: '     |  \\| || || |   |  _| \\___ \\| |_| | | | | \\___ \\ ' },
          { kind: 'accent', text: '     | |\\  || || |___| |___ ___) |  _  | | |_| |___) |' },
          { kind: 'accent', text: '     |_| \\_|___|_____|_____|____/|_| |_|  \\___/|____/ ' },
          { kind: 'output', text: `  User:       ${PERSONAL_PROFILE.name}` },
          { kind: 'output', text: `  Studio:     ${HACKIFYPRO_PROFILE.brand}` },
          { kind: 'output', text: `  Shell UI:   ${platform.activePlatform}` },
          { kind: 'output', text: `  Detected:   ${platform.detectedPlatform}` },
          { kind: 'output', text: `  Viewport:   ${platform.viewportWidth}x${platform.viewportHeight} (${platform.orientation})` },
          { kind: 'output', text: '  Apps:       14 loaded modules' }
        );
        break;

      case 'open': {
        const target = arg as AppId | undefined;
        const validIds: AppId[] = [
          'about',
          'projects',
          'hackifypro',
          'skills',
          'resume',
          'contact',
          'terminal',
          'explorer',
          'browser',
          'settings',
          'theme',
          'sysinfo',
          'gallery',
          'trash',
        ];
        if (target && validIds.includes(target)) {
          openApp(target);
          output.push({ kind: 'output', text: `Launching ${target}...` });
        } else {
          output.push({
            kind: 'error',
            text: `Specify a valid app id (${validIds.join(', ')}).`,
          });
        }
        break;
      }

      default:
        output.push({
          kind: 'error',
          text: `Command not found: "${cmd}". Type "help" for valid commands.`,
        });
    }

    appendAnimatedLines(output);
  };

  const suggestions = input.trim()
    ? COMMANDS.filter((c) => c.startsWith(input.trim().toLowerCase()))
    : [...COMMANDS];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      runCommand(input);
    } else if (e.key === 'Tab') {
      e.preventDefault();
      if (suggestions.length > 0) {
        setInput(suggestions[0]);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const nextIdx = Math.min(history.length - 1, historyIndex + 1);
        setHistoryIndex(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(history[nextIdx]);
      } else {
        setHistoryIndex(-1);
        setInput('');
      }
    }
  };

  return (
    <div
      className="flex flex-col h-full bg-[#040a07] text-emerald-100 font-mono text-xs sm:text-[13px]"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Suggestion Strip */}
      <div className="px-3 py-2 border-b border-emerald-500/20 bg-emerald-950/35 flex items-center gap-1.5 overflow-x-auto os-scroll shrink-0">
        <span className="text-[11px] text-emerald-400/70 shrink-0 mr-1">Commands:</span>
        {suggestions.slice(0, 8).map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              runCommand(cmd);
            }}
            className="px-2 py-1 rounded bg-emerald-500/10 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/20 text-[11px] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Terminal Output */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto os-scroll p-4 space-y-1.5">
        {lines.map((line) => (
          <pre
            key={line.id}
            className={`whitespace-pre-wrap break-words leading-relaxed font-mono ${
              line.kind === 'command'
                ? 'text-cyan-300 font-medium pt-1'
                : line.kind === 'accent'
                  ? 'text-emerald-400 font-semibold'
                  : line.kind === 'error'
                    ? 'text-rose-400'
                    : 'text-emerald-100/85'
            }`}
          >
            {line.text}
          </pre>
        ))}
      </div>

      {/* Input Line */}
      <div className="px-4 py-3 border-t border-emerald-500/20 bg-black/40 flex items-center gap-2 shrink-0">
        <span className="text-emerald-400 font-medium shrink-0">nilesh@nilesh-os:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="type a command (Tab to autocomplete)..."
          aria-label="Terminal command input"
          autoFocus
          className="flex-1 bg-transparent text-emerald-50 placeholder:text-emerald-400/35 focus:outline-none min-w-0"
        />
        <span className="w-2 h-4 bg-emerald-400 animate-pulse shrink-0" aria-hidden="true" />
      </div>
    </div>
  );
}
