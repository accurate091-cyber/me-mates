import React, { useEffect, useState } from 'react';
import { NOUN_RULE_CARDS, NounRuleCardData } from '../../../data/pos/noun/rules';

interface NounRulesSectionProps {
  cards?: NounRuleCardData[];
}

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
        {cards.map((card) => (
          <div
            key={card.id}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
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
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-medium text-slate-700">
                        TOEIC High Freq
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1.5 text-base font-semibold text-slate-900">{card.th}</h3>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveCard(card)}
                  className="shrink-0 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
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
                  className="rounded-md bg-slate-50 px-2 py-1 text-xs text-slate-700 ring-1 ring-inset ring-slate-200"
                >
                  {sec.label}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {activeCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="noun-rule-modal-title"
          onClick={() => setActiveCard(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium ${activeCard.badgeClass}`}
                  >
                    {activeCard.en}
                  </span>
                  {activeCard.toeicHighFreq && (
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-medium text-slate-700">
                      TOEIC High Freq
                    </span>
                  )}
                </div>
                <h3
                  id="noun-rule-modal-title"
                  className="mt-2 text-xl font-semibold text-slate-900"
                >
                  {activeCard.th}
                </h3>
                <p className="mt-1 text-sm text-slate-600">{activeCard.summary}</p>
              </div>

              <button
                type="button"
                onClick={() => setActiveCard(null)}
                aria-label="ปิดหน้าต่าง"
                className="shrink-0 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100"
              >
                ปิด (ESC)
              </button>
            </div>

            <div className={`mt-5 ${modalGridClass}`}>
              {activeCard.sections.map((sec) => (
                <div
                  key={sec.id}
                  className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-4"
                >
                  <div className="text-sm font-semibold text-slate-900">{sec.label}</div>
                  <p className="mt-1 text-xs text-slate-600">{sec.detail}</p>

                  {sec.tokens && sec.tokens.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {sec.tokens.map((tok) => (
                        <code
                          key={tok}
                          className="rounded bg-white px-2 py-0.5 text-xs text-slate-800 ring-1 ring-slate-200"
                        >
                          {tok}
                        </code>
                      ))}
                    </div>
                  )}

                  <ul className="mt-3 space-y-2 text-xs sm:text-sm">
                    {sec.examples.map((ex) => (
                      <li key={ex.en} className="leading-snug">
                        <div className="font-medium text-slate-900">
                          {ex.en}
                          {ex.note && (
                            <span className="ml-1.5 rounded bg-amber-100 px-1.5 py-0.5 text-[11px] font-medium text-amber-900">
                              {ex.note}
                            </span>
                          )}
                        </div>
                        <div className="text-slate-600">{ex.th}</div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {activeCard.trapCallout && (
              <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50/80 p-4">
                <div className="text-sm font-semibold text-amber-950">
                  {activeCard.trapCallout.title}
                </div>
                <ul className="mt-2 space-y-2 text-xs text-amber-900 sm:text-sm">
                  {activeCard.trapCallout.items.map((item) => (
                    <li key={item.example}>
                      <div className="font-medium">{item.rule}</div>
                      <div className="text-amber-800">
                        <span className="italic">{item.example}</span> — {item.th}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
