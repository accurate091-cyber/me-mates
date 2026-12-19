import React, { useEffect, useState } from 'react';
import { NOUN_RULE_CARDS, NounRuleCardData } from '../../../data/pos/noun/rules';

interface NounRulesSectionProps {
  cards?: NounRuleCardData[];
}

const MODAL_THEMES = {
  quantifiers: {
    headerBg: 'bg-gradient-to-r from-[#2e1065] via-indigo-900 to-sky-800 text-white',
    subText: 'text-indigo-100',
    pill: 'bg-white/15 text-amber-200 ring-1 ring-white/25',
    closeBtn: 'border-white/25 bg-white/10 text-white hover:bg-white/20',
    modalBorder: 'border-indigo-200/80 bg-gradient-to-b from-indigo-50/70 via-white to-sky-50/60',
    trapBox: 'border-amber-300 bg-gradient-to-r from-amber-50 via-orange-50 to-rose-50',
    trapTitle: 'text-amber-950',
    trapText: 'text-amber-900',
    trapSub: 'text-rose-800',
    columns: [
      {
        card: 'border-sky-200 bg-gradient-to-b from-sky-50 to-white shadow-sm',
        badge: 'bg-sky-100 text-sky-900 border-sky-200',
        token: 'bg-sky-50 text-sky-900 ring-sky-200',
        dot: 'bg-sky-500',
      },
      {
        card: 'border-violet-200 bg-gradient-to-b from-violet-50 to-white shadow-sm',
        badge: 'bg-violet-100 text-violet-900 border-violet-200',
        token: 'bg-violet-50 text-violet-900 ring-violet-200',
        dot: 'bg-violet-500',
      },
      {
        card: 'border-amber-200 bg-gradient-to-b from-amber-50 to-white shadow-sm',
        badge: 'bg-amber-100 text-amber-900 border-amber-200',
        token: 'bg-amber-50 text-amber-900 ring-amber-200',
        dot: 'bg-amber-500',
      },
    ],
  },
  possessive: {
    headerBg: 'bg-gradient-to-r from-emerald-900 via-teal-800 to-fuchsia-900 text-white',
    subText: 'text-emerald-100',
    pill: 'bg-white/15 text-pink-200 ring-1 ring-white/25',
    closeBtn: 'border-white/25 bg-white/10 text-white hover:bg-white/20',
    modalBorder: 'border-emerald-200/80 bg-gradient-to-b from-emerald-50/70 via-white to-pink-50/50',
    trapBox: 'border-pink-300 bg-gradient-to-r from-pink-50 via-fuchsia-50 to-amber-50',
    trapTitle: 'text-fuchsia-950',
    trapText: 'text-fuchsia-900',
    trapSub: 'text-rose-800',
    columns: [
      {
        card: 'border-emerald-200 bg-gradient-to-b from-emerald-50 to-white shadow-sm',
        badge: 'bg-emerald-100 text-emerald-900 border-emerald-200',
        token: 'bg-emerald-50 text-emerald-900 ring-emerald-200',
        dot: 'bg-emerald-500',
      },
      {
        card: 'border-cyan-200 bg-gradient-to-b from-cyan-50 to-white shadow-sm',
        badge: 'bg-cyan-100 text-cyan-900 border-cyan-200',
        token: 'bg-cyan-50 text-cyan-900 ring-cyan-200',
        dot: 'bg-cyan-500',
      },
      {
        card: 'border-pink-200 bg-gradient-to-b from-pink-50 to-white shadow-sm',
        badge: 'bg-pink-100 text-pink-900 border-pink-200',
        token: 'bg-pink-50 text-pink-900 ring-pink-200',
        dot: 'bg-pink-500',
      },
      {
        card: 'border-amber-200 bg-gradient-to-b from-amber-50 to-white shadow-sm',
        badge: 'bg-amber-100 text-amber-900 border-amber-200',
        token: 'bg-amber-50 text-amber-900 ring-amber-200',
        dot: 'bg-amber-500',
      },
    ],
  },
};

export const NounRulesSection: React.FC<NounRulesSectionProps> = ({
  cards = NOUN_RULE_CARDS,
}) => {
  const [activeCard, setActiveCard] = useState<NounRuleCardData | null>(null);

  useEffect(() => {
    if (!activeCard) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveCard(null);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeCard]);

  const theme =
    activeCard?.id === 'possessive' ? MODAL_THEMES.possessive : MODAL_THEMES.quantifiers;

  const modalGridClass =
    activeCard?.layout === 'quantifiers-3col'
      ? 'grid gap-4 md:grid-cols-3'
      : 'grid gap-4 sm:grid-cols-2';

  return (
    <section className="mt-8 space-y-4" aria-label="Noun rules: Quantifiers and Possessive Nouns">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">
          Quantifiers &amp; Possessive Nouns
        </h2>
        <p className="text-sm text-slate-600">
          คำบอกปริมาณคู่คำนาม และกฎการใช้อพอสโทรฟี (’s / ’) สำหรับข้อสอบ TOEIC
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {cards.map((card, idx) => {
          const isPossessive = card.id === 'possessive' || idx === 1;
          return (
            <div
              key={card.id}
              className={`flex flex-col justify-between rounded-2xl border p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
                isPossessive
                  ? 'border-emerald-200 bg-gradient-to-br from-emerald-50/80 via-white to-pink-50/70'
                  : 'border-indigo-200 bg-gradient-to-br from-indigo-50/80 via-white to-sky-50/70'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium ${card.badgeClass}`}
                      >
                        {card.en}
                      </span>
                      {card.toeicHighFreq && (
                        <span className="rounded-full bg-violet-100 px-2 py-0.5 text-[11px] font-semibold text-violet-800">
                          TOEIC High Freq
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1.5 text-base font-semibold text-slate-900">{card.th}</h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveCard(card)}
                    className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition ${
                      isPossessive
                        ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700'
                        : 'bg-gradient-to-r from-indigo-600 to-sky-600 hover:from-indigo-700 hover:to-sky-700'
                    }`}
                  >
                    ดูรายละเอียด
                  </button>
                </div>

                <p className="mt-2 text-sm text-slate-600">{card.summary}</p>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {card.sections.map((sec) => (
                  <span
                    key={sec.id}
                    className="rounded-lg bg-white/90 px-2.5 py-1 text-xs font-medium text-slate-700 ring-1 ring-inset ring-slate-200"
                  >
                    {sec.label}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {activeCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="noun-rule-modal-title"
          onClick={() => setActiveCard(null)}
        >
          <div
            className={`max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl border shadow-2xl ${theme.modalBorder}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`flex items-start justify-between gap-4 px-5 py-5 sm:px-6 ${theme.headerBg}`}>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold ${activeCard.badgeClass}`}
                  >
                    {activeCard.en}
                  </span>
                  {activeCard.toeicHighFreq && (
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${theme.pill}`}>
                      TOEIC High Freq
                    </span>
                  )}
                </div>
                <h3
                  id="noun-rule-modal-title"
                  className="mt-2 text-xl font-bold tracking-tight sm:text-2xl"
                >
                  {activeCard.th}
                </h3>
                <p className={`mt-1 text-sm ${theme.subText}`}>{activeCard.summary}</p>
              </div>

              <button
                type="button"
                onClick={() => setActiveCard(null)}
                aria-label="ปิดหน้าต่าง"
                className={`shrink-0 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${theme.closeBtn}`}
              >
                ปิด (ESC)
              </button>
            </div>

            <div className="p-5 sm:p-6">
              <div className={modalGridClass}>
                {activeCard.sections.map((sec, idx) => {
                  const colStyle = theme.columns[idx % theme.columns.length];
                  return (
                    <div
                      key={sec.id}
                      className={`rounded-2xl border p-4 ${colStyle.card}`}
                    >
                      <div className="flex items-center gap-2">
                        <span className={`h-2.5 w-2.5 rounded-full ${colStyle.dot}`} />
                        <span className={`rounded-md border px-2 py-0.5 text-xs font-semibold ${colStyle.badge}`}>
                          {sec.label}
                        </span>
                      </div>

                      <p className="mt-2 text-xs leading-relaxed text-slate-600">{sec.detail}</p>

                      {sec.tokens && sec.tokens.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {sec.tokens.map((tok) => (
                            <code
                              key={tok}
                              className={`rounded-md px-2 py-0.5 text-xs font-medium ring-1 ${colStyle.token}`}
                            >
                              {tok}
                            </code>
                          ))}
                        </div>
                      )}

                      <ul className="mt-3 space-y-2.5 text-xs sm:text-sm">
                        {sec.examples.map((ex) => (
                          <li
                            key={ex.en}
                            className="rounded-xl bg-white/85 px-3 py-2 ring-1 ring-slate-200/70"
                          >
                            <div className="font-semibold text-slate-900">
                              {ex.en}
                              {ex.note && (
                                <span className="ml-1.5 rounded-full bg-amber-200/90 px-2 py-0.5 text-[10px] font-bold text-amber-950">
                                  {ex.note}
                                </span>
                              )}
                            </div>
                            <div className="mt-0.5 text-slate-600">{ex.th}</div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>

              {activeCard.trapCallout && (
                <div className={`mt-5 rounded-2xl border p-4 shadow-xs ${theme.trapBox}`}>
                  <div className={`text-sm font-bold ${theme.trapTitle}`}>
                    {activeCard.trapCallout.title}
                  </div>
                  <ul className="mt-2.5 grid gap-2 text-xs sm:grid-cols-2 sm:text-sm">
                    {activeCard.trapCallout.items.map((item) => (
                      <li
                        key={item.example}
                        className="rounded-xl bg-white/80 p-3 ring-1 ring-amber-200/80"
                      >
                        <div className={`font-semibold ${theme.trapText}`}>{item.rule}</div>
                        <div className={`mt-0.5 ${theme.trapSub}`}>
                          <span className="font-medium italic">{item.example}</span> — {item.th}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
