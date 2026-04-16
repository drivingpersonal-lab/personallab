'use client';

import { useState } from 'react';
import { ANSWER_OPTIONS } from '@/constants/questions';

interface QuestionCardProps {
  questionText: string;
  guideText?: string;
  categoryLabel: string;
  categoryColor?: string;
  selectedAnswer: number | null;
  onAnswer: (score: number) => void;
}

export default function QuestionCard({
  questionText,
  guideText,
  categoryLabel,
  selectedAnswer,
  onAnswer,
}: QuestionCardProps) {
  const [pendingAnswer, setPendingAnswer] = useState<number | null>(null);
  const [hoveredScore, setHoveredScore] = useState<number | null>(null);

  const handleSelect = (score: number) => {
    if (pendingAnswer !== null) return;
    setPendingAnswer(score);
    setTimeout(() => {
      setPendingAnswer(null);
      onAnswer(score);
    }, 280);
  };

  const activeAnswer = pendingAnswer !== null ? pendingAnswer : selectedAnswer;
  const isDisabled = pendingAnswer !== null;

  const getButtonStyle = (score: number) => {
    const isSelected = activeAnswer === score;
    const isHovered = hoveredScore === score && !isDisabled;

    if (isSelected) {
      return {
        background: '#0071e3',
        color: '#ffffff',
        border: '1.5px solid #0071e3',
        boxShadow: '0 2px 12px rgba(0, 113, 227, 0.25)',
        transform: 'scale(1)',
      };
    }
    if (isHovered) {
      return {
        background: 'rgba(0, 113, 227, 0.05)',
        color: '#0071e3',
        border: '1.5px solid rgba(0, 113, 227, 0.35)',
        boxShadow: 'none',
        transform: 'scale(1)',
      };
    }
    return {
      background: '#ffffff',
      color: '#1d1d1f',
      border: '1.5px solid rgba(0, 0, 0, 0.1)',
      boxShadow: 'none',
      transform: 'scale(1)',
    };
  };

  return (
    /*
     * Floating white card on #f5f5f7 page.
     * Subtle shadow gives depth without heavy styling — modern/minimal.
     */
    <div
      className="w-full bg-white p-6 sm:p-7"
      style={{
        borderRadius: '20px',
        boxShadow: '0 2px 16px rgba(0, 0, 0, 0.07), 0 0 0 1px rgba(0, 0, 0, 0.04)',
      }}
    >
      {/* Category label — colored pill badge */}
      <span
        className="inline-block text-[11px] font-semibold px-2.5 py-1 rounded-[980px] mb-5 tracking-[0.04em]"
        style={{
          background: 'rgba(0,0,0,0.06)',
          color: '#1d1d1f',
        }}
      >
        {categoryLabel}
      </span>

      {/* Question text */}
      <p
        className="text-[19px] sm:text-[21px] font-semibold leading-[1.38] tracking-[-0.003em] mb-6"
        style={{ color: '#1d1d1f' }}
      >
        {questionText}
      </p>

      {/* Guide text */}
      {guideText && (
        <div
          className="rounded-xl p-4 mb-5"
          style={{
            background: 'rgba(0,0,0,0.04)',
            borderLeft: '3px solid rgba(0,0,0,0.15)',
          }}
        >
          <p
            className="text-[14px] leading-[1.5] tracking-[-0.016em] italic"
            style={{ color: '#1d1d1f' }}
          >
            {guideText}
          </p>
        </div>
      )}

      {/* Separator */}
      <div className="mb-4" style={{ height: '1px', background: 'rgba(0,0,0,0.06)' }} />

      {/* Answer options */}
      <div className="flex flex-col gap-2">
        {ANSWER_OPTIONS.map((option) => {
          const isSelected = activeAnswer === option.score;
          return (
            <button
              key={option.score}
              onClick={() => handleSelect(option.score)}
              onMouseEnter={() => !isDisabled && setHoveredScore(option.score)}
              onMouseLeave={() => setHoveredScore(null)}
              disabled={isDisabled}
              aria-pressed={isSelected}
              className="w-full text-left px-5 py-3.5 rounded-xl text-[15px] sm:text-[17px] tracking-[-0.022em] font-normal focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] focus-visible:ring-offset-2"
              style={{
                ...getButtonStyle(option.score),
                cursor: isDisabled ? 'not-allowed' : 'pointer',
                transition: 'background 0.15s ease, color 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease',
              }}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
