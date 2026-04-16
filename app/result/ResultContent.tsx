'use client';

import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useResultStore } from '@/stores/resultStore';
import { getAnxietyTypeById } from '@/constants/anxietyTypes';
import { getAdviceByTypeId } from '@/constants/adviceContent';
import RadarChart from '@/components/result/RadarChart';
import AnxietyTypeCard from '@/components/result/AnxietyTypeCard';
import AdviceChecklist from '@/components/result/AdviceChecklist';
import DetailSection from '@/components/result/DetailSection';
import ShareButtons from '@/components/result/ShareButtons';
import AnswersSummary from '@/components/result/AnswersSummary';

const SCORE_LABELS: Record<string, string> = {
  knowledge: '知識',
  skill: '技術',
  experience: '経験',
  environment: '環境',
};

const SCORE_COLORS: Record<string, string> = {
  knowledge:   '#1d1d1f',
  skill:       '#1d1d1f',
  experience:  '#1d1d1f',
  environment: '#1d1d1f',
};

export default function ResultContent() {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get('type');
  const result = useResultStore((s) => s.result);
  const [hydrated, setHydrated] = useState(false);

  const adviceSectionRef = useRef<HTMLDivElement>(null);
  const detailSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (useResultStore.persist.hasHydrated()) {
      setHydrated(true);
    } else {
      const unsub = useResultStore.persist.onFinishHydration(() => setHydrated(true));
      return unsub;
    }
  }, []);

  const isSharedMode = !!typeParam;
  const typeId = isSharedMode ? typeParam : result?.typeId;
  const anxietyType = typeId ? getAnxietyTypeById(typeId) : null;

  const scrollToAdvice = () => {
    adviceSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToDetail = () => {
    detailSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  if (!hydrated) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-[15px] tracking-[-0.016em]" style={{ color: '#86868b' }}>
          読み込み中...
        </div>
      </div>
    );
  }

  if (!typeId || !anxietyType) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4 gap-5">
        <p className="text-[17px] tracking-[-0.022em]" style={{ color: '#6e6e73' }}>
          診断結果が見つかりませんでした
        </p>
        <Link
          href="/diagnosis/1"
          className="apple-btn-primary"
        >
          診断を始める
        </Link>
      </div>
    );
  }

  const sharedAdviceItems = isSharedMode ? getAdviceByTypeId(anxietyType.id) : [];

  return (
    <div className="min-h-screen bg-white">
      {/* Apple global nav */}
      <nav className="apple-nav">
        <div className="max-w-[640px] mx-auto px-5 h-full flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-0.5 text-[17px] tracking-[-0.022em] transition-opacity hover:opacity-60"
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
            ホーム
          </Link>
          <h1
            className="text-[17px] font-semibold tracking-[-0.022em]"
            style={{ color: '#1d1d1f' }}
          >
            診断結果
          </h1>
          <div className="w-16" />
        </div>
      </nav>

      <div className="max-w-[640px] mx-auto px-4 py-8">
        {/* Shared mode banner */}
        {isSharedMode && (
          <div
            className="rounded-[18px] p-5 mb-5 text-center"
            style={{
              background: '#f5f5f7',
            }}
          >
            <p
              className="text-[15px] tracking-[-0.016em] mb-3"
              style={{ color: '#6e6e73' }}
            >
              シェアされた診断結果を表示しています
            </p>
            <Link
              href="/diagnosis/1"
              className="apple-btn-primary text-[15px]"
              style={{ padding: '10px 20px' }}
            >
              あなたも診断してみる →
            </Link>
          </div>
        )}

        {/* Radar chart */}
        {!isSharedMode && result && (
          <div className="apple-card p-5 mb-4">
            <h2
              className="text-[13px] font-semibold text-center mb-1 tracking-[-0.008em]"
              style={{ color: '#86868b' }}
            >
              不安度スコア
            </h2>
            <p
              className="text-[13px] text-center mb-3 tracking-[-0.008em]"
              style={{ color: '#86868b' }}
            >
              高いほど不安が強い分野です
            </p>
            <RadarChart scores={result.scores} />

            {/* Score badges */}
            <div className="grid grid-cols-2 gap-2 mt-3">
              {Object.entries(result.scores).map(([key, score]) => (
                <div
                  key={key}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5"
                  style={{ background: '#ffffff' }}
                >
                  <span
                    className="text-[13px] font-medium tracking-[-0.008em]"
                    style={{ color: '#6e6e73' }}
                  >
                    {SCORE_LABELS[key]}不安
                  </span>
                  <span
                    className="text-[15px] font-semibold tabular-nums tracking-[-0.016em]"
                    style={{ color: SCORE_COLORS[key] }}
                  >
                    {score}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Type card */}
        <div className="mb-4">
          <AnxietyTypeCard type={anxietyType} />
        </div>

        {/* Action buttons — primary + secondary Apple pill style */}
        {!isSharedMode && (
          <div className="grid grid-cols-2 gap-2.5 mb-4">
            {/* Primary: #0071e3 fill */}
            <button
              onClick={scrollToAdvice}
              className="py-3 px-4 rounded-[980px] text-[15px] font-normal tracking-[-0.016em] transition-all duration-200 active:scale-[0.98]"
              style={{ background: '#ffffff', color: '#1d1d1f', border: '1.5px solid #d2d2d7' }}
              onMouseEnter={(e) => { e.currentTarget.style.background = '#f5f5f7'; e.currentTarget.style.borderColor = '#b0b0b5'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = '#ffffff'; e.currentTarget.style.borderColor = '#d2d2d7'; }}
            >
              次の一歩を考える
            </button>
            {/* Secondary: white fill, #d2d2d7 border — Apple secondary button pattern */}
            <button
              onClick={scrollToDetail}
              className="py-3 px-4 rounded-[980px] text-[15px] font-normal tracking-[-0.016em] transition-all duration-200 active:scale-[0.98]"
              style={{
                background: '#ffffff',
                color: '#1d1d1f',
                border: '1.5px solid #d2d2d7',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#f5f5f7';
                e.currentTarget.style.borderColor = '#b0b0b5';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#ffffff';
                e.currentTarget.style.borderColor = '#d2d2d7';
              }}
            >
              詳細を見る
            </button>
          </div>
        )}

        {/* Share */}
        <div className="apple-card p-5 mb-4">
          <h2
            className="text-[13px] font-semibold mb-4 tracking-[-0.008em]"
            style={{ color: '#86868b' }}
          >
            結果をシェア
          </h2>
          <ShareButtons typeId={anxietyType.id} typeName={anxietyType.name} />
        </div>

        {/* Advice — normal mode */}
        {!isSharedMode && (
          <div ref={adviceSectionRef} className="apple-card p-5 mb-4">
            <h2
              className="text-[19px] font-semibold leading-[1.21] tracking-[-0.003em] mb-1"
              style={{ color: '#1d1d1f' }}
            >
              次の一歩を考える
            </h2>
            <p className="text-[13px] tracking-[-0.008em] mb-5" style={{ color: '#86868b' }}>
              あなたのタイプに合わせた、次の一歩のヒントをご紹介します
            </p>
            <AdviceChecklist typeId={anxietyType.id} />

            {/* Online diagnosis CTA */}
            <div
              className="mt-6 pt-5"
              style={{ borderTop: '1px solid rgba(0,0,0,0.08)' }}
            >
              <p
                className="text-[17px] font-semibold tracking-[-0.022em] mb-1"
                style={{ color: '#1d1d1f' }}
              >
                もっと詳しく自分の不安を知りたい方へ
              </p>
              <p
                className="text-[15px] leading-[1.47] tracking-[-0.016em] mb-4"
                style={{ color: '#6e6e73' }}
              >
                オンライン診断では、簡単診断では分からなかったあなたの不安をより深く掘り下げます。
              </p>
              <a
                href="https://drivingpersonal-lab.com/#contact"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-3.5 px-4 rounded-[980px] text-[17px] font-normal tracking-[-0.022em] transition-all duration-200 active:scale-[0.98] text-center"
                style={{ background: '#ffffff', color: '#1d1d1f', border: '1.5px solid #d2d2d7' }}
                onMouseEnter={(e) => { e.currentTarget.style.background = '#f5f5f7'; e.currentTarget.style.borderColor = '#b0b0b5'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = '#ffffff'; e.currentTarget.style.borderColor = '#d2d2d7'; }}
              >
                オンライン診断に申し込む
              </a>
            </div>
          </div>
        )}

        {/* Advice — shared mode */}
        {isSharedMode && (
          <div className="apple-card p-5 mb-4">
            <h2
              className="text-[19px] font-semibold leading-[1.21] tracking-[-0.003em] mb-1"
              style={{ color: '#1d1d1f' }}
            >
              次の一歩のヒント
            </h2>
            <p className="text-[13px] tracking-[-0.008em] mb-4" style={{ color: '#86868b' }}>
              自分で診断してからチェックしてみましょう
            </p>
            <div className="flex flex-col gap-3">
              {sharedAdviceItems.map((item) => (
                <div key={item.id} className="flex items-start gap-2">
                  <span className="flex-shrink-0 mt-0.5" style={{ color: '#0071e3' }}>•</span>
                  <p
                    className="text-[15px] leading-[1.47] tracking-[-0.016em]"
                    style={{ color: '#6e6e73' }}
                  >
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Detail — normal mode */}
        {!isSharedMode && result && (
          <div ref={detailSectionRef} className="mb-4">
            <h2
              className="text-[19px] font-semibold leading-[1.21] tracking-[-0.003em] mb-4"
              style={{ color: '#1d1d1f' }}
            >
              分類別の詳細
            </h2>
            <DetailSection scores={result.scores} />
            <div className="mt-3">
              <AnswersSummary rawAnswers={result.rawAnswers} />
            </div>
          </div>
        )}

        {/* Retry */}
        <div className="text-center mb-10">
          <Link
            href="/diagnosis/1"
            className="inline-block text-[17px] tracking-[-0.022em] transition-opacity hover:opacity-60"
            style={{ color: '#0071e3' }}
          >
            もう一度診断する
          </Link>
        </div>
      </div>

    </div>
  );
}
