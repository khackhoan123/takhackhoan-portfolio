'use client';

import React, { useEffect, useRef, useState, useMemo } from 'react';
import {
  Search,
  CornerDownLeft,
  Compass,
  FolderGit2,
  Gamepad2,
  Languages,
  SunMoon,
  Copy,
  X,
} from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { usePortfolioUI, type NavSectionId } from '@/components/portfolio/PortfolioUIContext';

interface CommandItem {
  id: string;
  group: 'navigation' | 'projects' | 'actions';
  label: string;
  icon: React.ReactNode;
  run: () => void;
}

export default function CommandPalette() {
  const { t, toggleLocale } = useLanguage();
  const {
    isCommandOpen,
    openCommandPalette,
    closeCommandPalette,
    setProjectTab,
    setActiveSection,
    toggleTheme,
  } = usePortfolioUI();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState<string>('');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [toastMessage, setToastMessage] = useState<string>('');

  // Global Ctrl+K / Cmd+K listener
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (dialogRef.current?.open) {
          closeCommandPalette();
        } else {
          openCommandPalette();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [openCommandPalette, closeCommandPalette]);

  // Sync native <dialog> showModal() / close() with React state
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isCommandOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
      setQuery('');
      setActiveIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isCommandOpen]);

  // Native close & Safari light-dismiss fallback
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      closeCommandPalette();
    };

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) {
        closeCommandPalette();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);

    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, [closeCommandPalette]);

  const jumpTo = (id: NavSectionId) => {
    setActiveSection(id);
    closeCommandPalette();
    requestAnimationFrame(() => {
      const target = document.getElementById(id);
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const commands: CommandItem[] = useMemo(
    () => [
      {
        id: 'nav-hero',
        group: 'navigation',
        label: t.commandPalette.actions.goAbout,
        icon: <Compass className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />,
        run: () => jumpTo('hero'),
      },
      {
        id: 'nav-skills',
        group: 'navigation',
        label: t.commandPalette.actions.goSkills,
        icon: <Compass className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />,
        run: () => jumpTo('skills'),
      },
      {
        id: 'nav-projects',
        group: 'navigation',
        label: t.commandPalette.actions.goProjects,
        icon: <Compass className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />,
        run: () => jumpTo('projects'),
      },
      {
        id: 'nav-experience',
        group: 'navigation',
        label: t.commandPalette.actions.goExperience,
        icon: <Compass className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />,
        run: () => jumpTo('experience'),
      },
      {
        id: 'filter-all',
        group: 'projects',
        label: t.commandPalette.actions.filterAll,
        icon: <FolderGit2 className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />,
        run: () => {
          setProjectTab('all');
          jumpTo('projects');
        },
      },
      {
        id: 'filter-game',
        group: 'projects',
        label: t.commandPalette.actions.filterGame,
        icon: <Gamepad2 className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />,
        run: () => {
          setProjectTab('game');
          jumpTo('projects');
        },
      },
      {
        id: 'filter-public',
        group: 'projects',
        label: t.commandPalette.actions.filterPublic,
        icon: <FolderGit2 className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />,
        run: () => {
          setProjectTab('public');
          jumpTo('projects');
        },
      },
      {
        id: 'filter-enterprise',
        group: 'projects',
        label: t.commandPalette.actions.filterEnterprise,
        icon: <FolderGit2 className="w-3.5 h-3.5 text-zinc-300" aria-hidden="true" />,
        run: () => {
          setProjectTab('enterprise');
          jumpTo('projects');
        },
      },
      {
        id: 'action-lang',
        group: 'actions',
        label: t.commandPalette.actions.toggleLanguage,
        icon: <Languages className="w-3.5 h-3.5 text-slate-500 dark:text-slate-300" aria-hidden="true" />,
        run: () => {
          toggleLocale();
          closeCommandPalette();
        },
      },
      {
        id: 'action-theme',
        group: 'actions',
        label: t.commandPalette.actions.toggleTheme,
        icon: <SunMoon className="w-3.5 h-3.5 text-orange-500 dark:text-orange-400" aria-hidden="true" />,
        run: () => {
          toggleTheme();
          closeCommandPalette();
        },
      },
      {
        id: 'action-copy-email',
        group: 'actions',
        label: t.commandPalette.actions.copyEmail,
        icon: <Copy className="w-3.5 h-3.5 text-zinc-300" aria-hidden="true" />,
        run: async () => {
          try {
            await navigator.clipboard.writeText('takhackhoan@gmail.com');
            setToastMessage(t.nav.emailCopied);
            setTimeout(() => setToastMessage(''), 2000);
          } catch {
            setToastMessage(t.nav.copyFailed);
          }
          closeCommandPalette();
        },
      },
    ],
    [t, toggleLocale, closeCommandPalette, setProjectTab]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((cmd) => cmd.label.toLowerCase().includes(q));
  }, [commands, query]);

  const grouped = useMemo(() => {
    const order: Array<CommandItem['group']> = ['navigation', 'projects', 'actions'];
    return order
      .map((group) => ({
        group,
        label: t.commandPalette.groups[group],
        items: filtered.filter((item) => item.group === group),
      }))
      .filter((section) => section.items.length > 0);
  }, [filtered, t]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length === 0 ? 0 : (prev + 1) % filtered.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length === 0 ? 0 : (prev - 1 + filtered.length) % filtered.length
      );
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].run();
    }
  };

  return (
    <>
      <dialog
        ref={dialogRef}
        aria-labelledby="command-palette-title"
        closedby="any"
        className="m-auto mt-[8dvh] w-[calc(100%-2rem)] max-w-lg max-h-[80dvh] rounded-xl bg-[#111113] border border-white/15 p-0 text-zinc-100 shadow-2xl overflow-hidden"
      >
        <h1 id="command-palette-title" className="sr-only">
          {t.commandPalette.title}
        </h1>

        <div className="flex items-center gap-3 px-4 py-3 border-b border-white/10">
          <Search className="w-4 h-4 text-zinc-400 shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder={t.commandPalette.placeholder}
            aria-label={t.commandPalette.placeholder}
            className="w-full bg-transparent text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={closeCommandPalette}
            aria-label={t.commandPalette.closeLabel}
            className="p-1 rounded-md text-zinc-400 hover:text-zinc-100 hover:bg-white/5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[calc(80dvh-3.25rem)] overflow-y-auto p-2 space-y-1.5">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs text-zinc-500">
              {t.commandPalette.emptyState}
            </div>
          ) : (
            grouped.map((section) => (
              <div key={section.group}>
                <div className="px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  {section.label}
                </div>
                <ul role="listbox" aria-label={section.label} className="space-y-0.5">
                  {section.items.map((cmd) => {
                    const globalIdx = filtered.indexOf(cmd);
                    const isSelected = globalIdx === activeIndex;
                    return (
                      <li key={cmd.id} role="option" aria-selected={isSelected}>
                        <button
                          type="button"
                          onClick={cmd.run}
                          onMouseEnter={() => setActiveIndex(globalIdx)}
                          className={`w-full min-h-[44px] flex items-center justify-between gap-3 px-2.5 py-2 rounded-lg text-left text-xs sm:text-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 ${
                            isSelected
                              ? 'bg-white/[0.08] text-zinc-50'
                              : 'text-zinc-300 hover:bg-white/[0.04]'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            {cmd.icon}
                            <span className="truncate">{cmd.label}</span>
                          </span>
                          {isSelected && (
                            <CornerDownLeft
                              className="w-3.5 h-3.5 text-zinc-400 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))
          )}
        </div>
      </dialog>

      <span className="sr-only" role="status" aria-live="polite">
        {toastMessage}
      </span>
    </>
  );
}
