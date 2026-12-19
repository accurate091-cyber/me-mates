import React, { useState } from 'react';
import { NOUN_RULE_CARDS, NounRuleCardData } from '../../../data/pos/noun/rules';

interface NounRulesSectionProps {
  cards?: NounRuleCardData[];
  defaultOpenId?: NounRuleCardData['id'] | null;
}

export const NounRulesSection: React.FC<NounRulesSectionProps> = ({
  cards = NOUN_RULE_CARDS,
  defaultOpenId = null,
}) => {
  const [openId, setOpenId] = useState<NounRuleCardData['id'] | null>(defaultOpenId);

  const toggleCard = (id: NounRuleCardData['id']) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="mt-8 space-y-4" aria-label="Noun rules: Quantifiers and Possessive Nouns">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Quantifiers &amp; Possessive Nouns
          </h2>
          <p className="text-sm text-slate-600">
            คำบอกปริมาณคู่คำนาม และกฎการใช้อพอสโทรฟี (’s / ’) สำหรับข้อสอบ TOEIC
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {cards.map((card) => {
          const isOpen = openId === card.id;
          const sectionGridClass =
            card.layout === 'quantifiers-3col'
              ? 'grid gap-3 md:grid-cols-3'
              : 'grid gap-3 sm:grid-cols-2';

          return (
            <div
              key={card.id}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            >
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
                  onClick={() => toggleCard(card.id)}
                  aria-expanded={isOpen}
                  className="shrink-0 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  {isOpen ? 'ซ่อนรายละเอียด' : 'ดูรายละเอียด'}
                </button>
              </div>

              <p className="mt-2 text-sm text-slate-600">{card.summary}</p>

              {/* สรุปชิปสั้น ๆ บนการ์ด */}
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

              {isOpen && (
                <div className="mt-4 space-y-3 border-t border-slate-100 pt-3">
                  <div className={sectionGridClass}>
                    {card.sections.map((sec) => (
                      <div
                        key={sec.id}
                        className="rounded-lg border border-slate-200/80 bg-slate-50/70 p-3"
                      >
                        <div className="text-xs font-semibold text-slate-900">{sec.label}</div>
                        <p className="mt-0.5 text-[11px] text-slate-600">{sec.detail}</p>

                        {sec.tokens && sec.tokens.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-1">
                            {sec.tokens.map((tok) => (
                              <code
                                key={tok}
                                className="rounded bg-white px-1.5 py-0.5 text-[11px] text-slate-800 ring-1 ring-slate-200"
                              >
                                {tok}
                              </code>
                            ))}
                          </div>
                        )}

                        <ul className="mt-2.5 space-y-1.5 text-xs">
                          {sec.examples.map((ex) => (
                            <li key={ex.en} className="leading-snug">
                              <div className="font-medium text-slate-900">
                                {ex.en}
                                {ex.note && (
                                  <span className="ml-1.5 rounded bg-amber-100/80 px-1 py-0.5 text-[10px] font-medium text-amber-900">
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

                  {card.trapCallout && (
                    <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3">
                      <div className="text-xs font-semibold text-amber-950">
                        {card.trapCallout.title}
                      </div>
                      <ul className="mt-1.5 space-y-1.5 text-xs text-amber-900">
                        {card.trapCallout.items.map((item) => (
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
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
