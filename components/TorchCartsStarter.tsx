'use client';

import React, { useRef, useState, useSyncExternalStore } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Check, Plus, Trash2 } from 'lucide-react';

type ProjectDirection = 'storefront' | 'ordering' | 'operations' | 'showcase';

interface ChecklistItem {
  id: string;
  label: string;
  done: boolean;
}

interface ProjectBriefState {
  direction: ProjectDirection;
  summary: string;
  audience: string;
  checklist: ChecklistItem[];
}

const STORAGE_KEY = 'torch-carts-brief-v1';
const STORAGE_CHANGE_EVENT = 'torch-carts-brief-change';

const DIRECTION_OPTIONS: Array<{
  id: ProjectDirection;
  title: string;
  description: string;
}> = [
  {
    id: 'storefront',
    title: 'Storefront',
    description: 'Product catalog, item variants, pricing, and checkout flow.',
  },
  {
    id: 'ordering',
    title: 'Ordering App',
    description: 'Menu or inventory browser with quick cart building and order review.',
  },
  {
    id: 'operations',
    title: 'Operations Tool',
    description: 'Cart tracking, dispatch notes, schedules, and maintenance logs.',
  },
  {
    id: 'showcase',
    title: 'Brand Site',
    description: 'Editorial presentation, specifications, gallery, and inquiry form.',
  },
];

const DEFAULT_STATE: ProjectBriefState = {
  direction: 'storefront',
  summary: '',
  audience: '',
  checklist: [
    { id: 'item-1', label: 'Confirm core product or service focus', done: false },
    { id: 'item-2', label: 'Choose visual palette and photography direction', done: false },
    { id: 'item-3', label: 'Outline primary user actions and pages', done: false },
  ],
};

const DEFAULT_SNAPSHOT = JSON.stringify(DEFAULT_STATE);

function isValidDirection(value: unknown): value is ProjectDirection {
  return (
    value === 'storefront' ||
    value === 'ordering' ||
    value === 'operations' ||
    value === 'showcase'
  );
}

function parseSnapshot(raw: string | null): ProjectBriefState {
  if (!raw) return DEFAULT_STATE;
  try {
    const parsed = JSON.parse(raw) as Partial<ProjectBriefState>;
    return {
      direction: isValidDirection(parsed.direction) ? parsed.direction : DEFAULT_STATE.direction,
      summary: typeof parsed.summary === 'string' ? parsed.summary : '',
      audience: typeof parsed.audience === 'string' ? parsed.audience : '',
      checklist: Array.isArray(parsed.checklist)
        ? parsed.checklist.filter(
            (entry): entry is ChecklistItem =>
              typeof entry === 'object' &&
              entry !== null &&
              typeof entry.id === 'string' &&
              typeof entry.label === 'string' &&
              typeof entry.done === 'boolean'
          )
        : DEFAULT_STATE.checklist,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function subscribeToBrief(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === STORAGE_KEY) {
      callback();
    }
  };
  const onLocalChange = () => callback();
  window.addEventListener('storage', onStorage);
  window.addEventListener(STORAGE_CHANGE_EVENT, onLocalChange);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(STORAGE_CHANGE_EVENT, onLocalChange);
  };
}

function getBriefSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? DEFAULT_SNAPSHOT;
  } catch {
    return DEFAULT_SNAPSHOT;
  }
}

function getServerBriefSnapshot(): string {
  return DEFAULT_SNAPSHOT;
}

function writeBriefState(next: ProjectBriefState) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(STORAGE_CHANGE_EVENT));
  } catch {
    // Ignore storage quota errors in restricted browsing contexts.
  }
}

let itemCounter = 0;

function createItemId(): string {
  itemCounter += 1;
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `item-${crypto.randomUUID()}`;
  }
  return `item-${Date.now()}-${itemCounter}`;
}

export default function TorchCartsStarter() {
  const snapshot = useSyncExternalStore(
    subscribeToBrief,
    getBriefSnapshot,
    getServerBriefSnapshot
  );
  const brief = parseSnapshot(snapshot);
  const [newItemText, setNewItemText] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);
  const summaryInputRef = useRef<HTMLTextAreaElement>(null);

  const updateBrief = (updater: (prev: ProjectBriefState) => ProjectBriefState) => {
    writeBriefState(updater(brief));
  };

  const completedCount = brief.checklist.filter((item) => item.done).length;
  const totalCount = brief.checklist.length;
  const selectedDirection =
    DIRECTION_OPTIONS.find((opt) => opt.id === brief.direction) ?? DIRECTION_OPTIONS[0];

  const focusBriefSection = () => {
    const section = document.getElementById('brief');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      summaryInputRef.current?.focus();
    }, 350);
  };

  const handleSaveSnapshot = () => {
    try {
      writeBriefState(brief);
      setSavedNotice(true);
      window.setTimeout(() => setSavedNotice(false), 2000);
    } catch {
      setSavedNotice(false);
    }
  };

  const handleAddChecklistItem = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newItemText.trim();
    if (!trimmed) return;
    const nextItem: ChecklistItem = {
      id: createItemId(),
      label: trimmed,
      done: false,
    };
    updateBrief((prev) => ({
      ...prev,
      checklist: [...prev.checklist, nextItem],
    }));
    setNewItemText('');
  };

  const handleToggleItem = (id: string) => {
    updateBrief((prev) => ({
      ...prev,
      checklist: prev.checklist.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      ),
    }));
  };

  const handleDeleteItem = (id: string) => {
    updateBrief((prev) => ({
      ...prev,
      checklist: prev.checklist.filter((item) => item.id !== id),
    }));
  };

  const handleReset = () => {
    writeBriefState(DEFAULT_STATE);
    setNewItemText('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#111318]">
      {/* Top Bar Contract: exactly 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-20 bg-[#F8F9FA]/95 backdrop-blur-sm border-b border-[#E4E7EC]">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#overview"
            className="font-display text-lg font-bold tracking-tight text-[#111318] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B45309]"
          >
            Torch Carts
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#4B5563]"
          >
            <a
              href="#overview"
              className="hover:text-[#111318] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Overview
            </a>
            <a
              href="#direction"
              className="hover:text-[#111318] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Direction
            </a>
            <a
              href="#brief"
              className="hover:text-[#111318] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Brief
            </a>
            <a
              href="#checklist"
              className="hover:text-[#111318] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Checklist
            </a>
          </nav>

          <button
            type="button"
            onClick={focusBriefSection}
            className="px-4 py-2 text-sm font-medium text-white bg-[#111318] hover:bg-[#B45309] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309]"
          >
            Edit Brief
          </button>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section
          id="overview"
          className="max-w-6xl mx-auto px-6 pt-20 pb-16 md:pt-28 md:pb-24 border-b border-[#E4E7EC]"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <p className="text-sm text-[#4B5563] mb-4">
              New Project
              <span aria-hidden="true" className="mx-2 text-[#9CA3AF]">
                ·
              </span>
              {selectedDirection.title}
              <span aria-hidden="true" className="mx-2 text-[#9CA3AF]">
                ·
              </span>
              <span className="tabular-nums">
                {completedCount}/{totalCount} tasks done
              </span>
            </p>

            <h1 className="font-display font-bold tracking-tight text-[#111318] leading-[1.05] text-[clamp(2.5rem,5vw,4rem)] text-balance mb-6">
              Torch Carts
            </h1>

            <p className="text-base md:text-lg text-[#4B5563] leading-relaxed max-w-[60ch] mb-10">
              Your project foundation is set up and ready to build. Choose a product
              direction below, record your initial requirements, and add the features
              you want built next.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={focusBriefSection}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#B45309] hover:bg-[#92400E] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309]"
              >
                <span>Open Project Brief</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href="#checklist"
                className="px-4 py-2.5 text-sm font-medium text-[#111318] hover:text-[#B45309] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309]"
              >
                Review Checklist
              </a>
            </div>
          </motion.div>
        </section>

        {/* Project Direction Section */}
        <section
          id="direction"
          className="max-w-6xl mx-auto px-6 py-16 md:py-20 border-b border-[#E4E7EC]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-[#111318] mb-3 text-balance">
                01. Choose a direction
              </h2>
              <p className="text-sm md:text-base text-[#4B5563] leading-relaxed">
                Pick the structure that best matches what Torch Carts should become.
                Your selection saves locally in this browser.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {DIRECTION_OPTIONS.map((option) => {
                const isSelected = brief.direction === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() =>
                      updateBrief((prev) => ({ ...prev, direction: option.id }))
                    }
                    aria-pressed={isSelected}
                    className={`text-left p-5 rounded-lg border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309] ${
                      isSelected
                        ? 'bg-white border-[#B45309]'
                        : 'bg-white border-[#E4E7EC] hover:border-[#9CA3AF]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <span className="font-display text-base font-semibold text-[#111318]">
                        {option.title}
                      </span>
                      <span
                        className={`text-xs font-medium ${
                          isSelected ? 'text-[#B45309]' : 'text-[#6B7280]'
                        }`}
                      >
                        {isSelected ? 'Selected' : 'Select'}
                      </span>
                    </div>
                    <p className="text-sm text-[#4B5563] leading-relaxed">
                      {option.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Project Brief Section */}
        <section
          id="brief"
          className="max-w-6xl mx-auto px-6 py-16 md:py-20 border-b border-[#E4E7EC]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-[#111318] mb-3 text-balance">
                02. Project brief
              </h2>
              <p className="text-sm md:text-base text-[#4B5563] leading-relaxed mb-6">
                Jot down what Torch Carts offers and who it serves so the scope stays
                focused as you expand it.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="text-sm font-medium text-[#4B5563] hover:text-[#111318] underline underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B45309]"
              >
                Reset brief to defaults
              </button>
            </div>

            <div className="lg:col-span-8 bg-white border border-[#E4E7EC] rounded-lg p-6 md:p-8 space-y-6">
              <div>
                <label
                  htmlFor="brief-summary"
                  className="block text-sm font-medium text-[#111318] mb-2"
                >
                  What is Torch Carts?
                </label>
                <textarea
                  ref={summaryInputRef}
                  id="brief-summary"
                  rows={4}
                  value={brief.summary}
                  onChange={(e) =>
                    updateBrief((prev) => ({ ...prev, summary: e.target.value }))
                  }
                  placeholder="Describe the products, core workflow, or primary goal of Torch Carts."
                  className="w-full rounded-md border border-[#D1D5DB] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#111318] placeholder:text-[#6B7280] focus:bg-white focus:border-[#B45309] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309]/20 transition-colors resize-y"
                />
              </div>

              <div>
                <label
                  htmlFor="brief-audience"
                  className="block text-sm font-medium text-[#111318] mb-2"
                >
                  Target audience
                </label>
                <input
                  id="brief-audience"
                  type="text"
                  value={brief.audience}
                  onChange={(e) =>
                    updateBrief((prev) => ({ ...prev, audience: e.target.value }))
                  }
                  placeholder="Who will use this site or app?"
                  className="w-full rounded-md border border-[#D1D5DB] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#111318] placeholder:text-[#6B7280] focus:bg-white focus:border-[#B45309] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309]/20 transition-colors"
                />
              </div>

              <div className="flex items-center justify-between gap-4 pt-2 border-t border-[#E4E7EC]">
                <p className="text-xs text-[#4B5563]">
                  {savedNotice
                    ? 'Brief saved to this browser.'
                    : `Direction: ${selectedDirection.title}`}
                </p>
                <button
                  type="button"
                  onClick={handleSaveSnapshot}
                  className="px-4 py-2 text-sm font-medium text-white bg-[#111318] hover:bg-[#B45309] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309]"
                >
                  Save Brief
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Starter Checklist Section */}
        <section id="checklist" className="max-w-6xl mx-auto px-6 py-16 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-[#111318] mb-3 text-balance">
                03. Setup checklist
              </h2>
              <p className="text-sm md:text-base text-[#4B5563] leading-relaxed mb-3">
                Track the decisions needed before building the next screens.
              </p>
              <p className="text-sm text-[#111318] font-medium tabular-nums">
                {completedCount} of {totalCount} completed
              </p>
            </div>

            <div className="lg:col-span-8 bg-white border border-[#E4E7EC] rounded-lg p-6 md:p-8">
              <form
                onSubmit={handleAddChecklistItem}
                className="flex flex-col sm:flex-row gap-3 mb-6"
              >
                <label htmlFor="new-checklist-item" className="sr-only">
                  New checklist item
                </label>
                <input
                  id="new-checklist-item"
                  type="text"
                  value={newItemText}
                  onChange={(e) => setNewItemText(e.target.value)}
                  placeholder="Add a feature, page, or decision to track..."
                  className="flex-1 rounded-md border border-[#D1D5DB] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#111318] placeholder:text-[#6B7280] focus:bg-white focus:border-[#B45309] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309]/20 transition-colors"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium text-white bg-[#111318] hover:bg-[#B45309] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309]"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Add Task</span>
                </button>
              </form>

              {brief.checklist.length === 0 ? (
                <p className="text-sm text-[#4B5563] py-6 text-center border-t border-[#E4E7EC]">
                  No tasks yet. Add your first item above to plan Torch Carts.
                </p>
              ) : (
                <ul className="divide-y divide-[#E4E7EC] border-t border-[#E4E7EC]">
                  {brief.checklist.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-4 py-3.5"
                    >
                      <button
                        type="button"
                        onClick={() => handleToggleItem(item.id)}
                        className="flex items-center gap-3 text-left flex-1 min-w-0 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309] rounded"
                        aria-pressed={item.done}
                      >
                        <span
                          className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                            item.done
                              ? 'bg-[#B45309] border-[#B45309] text-white'
                              : 'bg-white border-[#9CA3AF] group-hover:border-[#111318]'
                          }`}
                        >
                          {item.done && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                        </span>
                        <span
                          className={`text-sm truncate ${
                            item.done
                              ? 'text-[#6B7280] line-through'
                              : 'text-[#111318]'
                          }`}
                        >
                          {item.label}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteItem(item.id)}
                        aria-label={`Remove ${item.label}`}
                        className="p-2 text-[#6B7280] hover:text-[#B91C1C] transition-colors rounded shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309]"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E4E7EC] bg-white">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[#4B5563]">
          <span className="font-display font-semibold text-[#111318]">
            Torch Carts
          </span>
          <div className="flex items-center gap-6">
            <a href="#overview" className="hover:text-[#111318] transition-colors">
              Overview
            </a>
            <a href="#direction" className="hover:text-[#111318] transition-colors">
              Direction
            </a>
            <a href="#brief" className="hover:text-[#111318] transition-colors">
              Brief
            </a>
            <a href="#checklist" className="hover:text-[#111318] transition-colors">
              Checklist
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
