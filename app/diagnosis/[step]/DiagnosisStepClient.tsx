'use client';

import { useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useDiagnosisStore } from '@/stores/diagnosisStore';
import { useResultStore } from '@/stores/resultStore';
import { QUESTIONS, ANXIETY_TYPE_LABELS } from '@/constants/questions';
import { calcScores, resolveTypeId } from '@/lib/scoreCalculator';
import ProgressBar from '@/components/diagnosis/ProgressBar';
import QuestionCard from '@/components/diagnosis/QuestionCard';
import Link from 'next/link';

interface DiagnosisStepPageProps {
  params: { step: string };
}

const CATEGORY_COLORS: Record<string, string> = {
  knowledge:   '#1d1d1f',
  skill:       '#1d1d1f',
  experience:  '#1d1d1f',
  environment: '#1d1d1f',
};

export default function DiagnosisStepClient({ params }: DiagnosisStepPageProps) {
  const router = useRouter();
  const stepNum = parseInt(params.step, 10);
  const { answers, setAnswer } = useDiagnosisStore();
  const setResult = useResultStore((s) => s.setResult);

  const isValidStep = stepNum >= 1 && stepNum <= 16 && !isNaN(stepNum);
  const question = isValidStep ? QUESTIONS[stepNum - 1] : null;

  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      document.body.style.overflow = '';
    };
  }, []);

  const handleAnswer = useCallback(
    (score: number) => {
      setAnswer(stepNum, score);

      if (stepNum === 16) {
        const rawAnswers = [...answers];
        rawAnswers[15] = score;
        const validAnswers = rawAnswers.map((a) => (a === null ? 0 : a));
        const scores = calcScores(validAnswers);
        const typeId = resolveTypeId(scores);
        const takenAt = new Date().toISOString();
        setResult({ takenAt, scores, typeId, rawAnswers: validAnswers, checkedAdviceIds: [] });
        router.push('/result');
      } else {
        router.push(`/diagnosis/${stepNum + 1}`);
      }
    },
    [stepNum, answers, setAnswer, setResult, router]
  );

  if (!isValidStep || !question) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
        <p className="text-[17px] mb-4" style={{ color: '#6e6e73' }}>
          無効なステップです
        </p>
        <Link href="/diagnosis/1" className="text-[17px]" style={{ color: '#0071e3' }}>
          最初から始める
        </Link>
      </div>
    );
  }

  const categoryColor = CATEGORY_COLORS[question.anxietyType] ?? '#1d1d1f';

  return (
    <div className="overflow-hidden flex flex-col" style={{ height: '100dvh', background: '#f5f5f7' }}>
      {/* Apple global nav — always white/frosted */}
      <nav className="apple-nav flex-shrink-0">
        <div className="max-w-[640px] mx-auto px-5 h-full flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-0.5 text-[17px] transition-opacity hover:opacity-60"
            style={{ color: '#0071e3' }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-[18px] h-[18px]"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
            ホームに戻る
          </Link>
          <div className="w-16" />
        </div>
      </nav>

      <div className="flex-1 overflow-hidden flex flex-col max-w-[640px] w-full mx-auto px-4 py-6 gap-4">
        {/* Progress */}
        <div className="flex-shrink-0">
          <ProgressBar current={stepNum} total={16} />
        </div>

        {/* Question card — floating white on #f5f5f7 */}
        <div className="flex-1 overflow-hidden">
          <QuestionCard
            key={stepNum}
            questionText={question.questionText}
            guideText={question.guideText}
            categoryLabel={ANXIETY_TYPE_LABELS[question.anxietyType]}
            categoryColor={categoryColor}
            selectedAnswer={null}
            onAnswer={handleAnswer}
          />
        </div>

        {/* Back */}
        {stepNum > 1 && (
          <div className="flex-shrink-0 text-center">
            <button
              onClick={() => router.back()}
              className="text-[15px] transition-opacity hover:opacity-60"
              style={{ color: '#86868b' }}
            >
              ← 前の質問に戻る
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
