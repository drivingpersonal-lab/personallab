'use client';

import { useState } from 'react';
import { QUESTIONS, ANSWER_OPTIONS, ANXIETY_TYPE_LABELS } from '@/constants/questions';

interface Props {
  rawAnswers: number[];
}

export default function AnswersSummary({ rawAnswers }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="rounded-[18px] overflow-hidden"
      style={{ border: '1px solid rgba(0,0,0,0.08)' }}
    >
      {/* Toggle button — Apple secondary style: white bg, subtle border */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-4 py-3 text-left transition-colors"
        style={{ background: '#ffffff' }}
        onMouseEnter={(e) => (e.currentTarget.style.background = '#f5f5f7')}
        onMouseLeave={(e) => (e.currentTarget.style.background = '#ffffff')}
      >
        <span
          className="text-[15px] font-normal tracking-[-0.016em]"
          style={{ color: '#1d1d1f' }}
        >
          16問の回答を確認する
        </span>
        <span className="text-[13px]" style={{ color: '#86868b' }}>
          {open ? '▲' : '▼'}
        </span>
      </button>

      {open && (
        <div style={{ borderTop: '1px solid rgba(0,0,0,0.08)' }}>
          {QUESTIONS.map((q, i) => {
            const answerScore = rawAnswers[q.orderIndex - 1] ?? 0;
            const answerLabel = ANSWER_OPTIONS.find((o) => o.score === answerScore)?.label ?? '—';

            // Badge color based on score
            const badgeBg =
              answerScore === 0 ? 'rgba(0,0,0,0.05)' :
                                  'rgba(0,0,0,0.08)';
            const badgeColor =
              answerScore === 0 ? '#86868b' :
                                  '#1d1d1f';

            return (
              <div
                key={q.id}
                className="px-4 py-3"
                style={{
                  borderTop: i === 0 ? 'none' : '1px solid rgba(0,0,0,0.06)',
                }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <span
                      className="text-[11px] font-semibold mr-1.5 tabular-nums"
                      style={{ color: '#86868b' }}
                    >
                      Q{q.id}
                    </span>
                    <span
                      className="text-[13px] leading-[1.43] tracking-[-0.008em]"
                      style={{ color: '#1d1d1f' }}
                    >
                      {q.questionText}
                    </span>
                  </div>
                  <span
                    className="flex-shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-[980px]"
                    style={{ background: badgeBg, color: badgeColor }}
                  >
                    {answerLabel}
                  </span>
                </div>
                <p
                  className="text-[11px] mt-0.5 ml-5 tracking-[0.04em]"
                  style={{ color: '#86868b' }}
                >
                  {ANXIETY_TYPE_LABELS[q.anxietyType]}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
