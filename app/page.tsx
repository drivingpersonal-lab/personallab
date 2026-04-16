'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useResultStore } from '@/stores/resultStore';
import { getAnxietyTypeById } from '@/constants/anxietyTypes';

const CATEGORY_CARDS = [
  {
    key: 'knowledge',
    label: '知識不安',
    color: '#1d1d1f',
    bg: 'rgba(0, 0, 0, 0.04)',
    description: 'ルールや標識の意味があいまい…という不安',
  },
  {
    key: 'skill',
    label: '技術不安',
    color: '#1d1d1f',
    bg: 'rgba(0, 0, 0, 0.04)',
    description: '体がうまく動かせるか・操作が怖い…という不安',
  },
  {
    key: 'experience',
    label: '経験不安',
    color: '#1d1d1f',
    bg: 'rgba(0, 0, 0, 0.04)',
    description: '過去の怖い経験が頭から離れない…という不安',
  },
  {
    key: 'environment',
    label: '環境不安',
    color: '#1d1d1f',
    bg: 'rgba(0, 0, 0, 0.04)',
    description: '一人で運転できるか・緊急時が心配…という不安',
  },
];

export default function HomePage() {
  const result = useResultStore((s) => s.result);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const prevType = mounted && result ? getAnxietyTypeById(result.typeId) : null;
  const prevDate =
    mounted && result
      ? new Date(result.takenAt).toLocaleDateString('ja-JP', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })
      : null;

  return (
    <div className="bg-white overflow-hidden" style={{ height: '100dvh' }}>
      <div className="h-full flex flex-col justify-between px-6 py-8 max-w-[560px] mx-auto">

        {/* Hero */}
        <div className="text-center">
          <p
            className="text-[12px] font-semibold mb-3 tracking-[0.1em] uppercase"
            style={{ color: '#0071e3' }}
          >
            1分で簡単診断
          </p>
          <h1
            className="font-semibold leading-[1.1] tracking-[-0.02em] mb-3 text-balance"
            style={{ fontSize: 'clamp(1.9rem, 6vw, 3rem)', color: '#1d1d1f' }}
          >
            運転パーソナルラボ
          </h1>
          <p
            className="text-[14px] leading-[1.6] mb-6 max-w-[300px] mx-auto"
            style={{ color: '#6e6e73' }}
          >
            知識・技術・経験・環境の4分類で
            あなたの運転不安タイプを診断します
          </p>
          <Link href="/diagnosis/1" className="apple-btn-primary">
            診断を始める
          </Link>
          <p className="mt-2.5 text-[12px]" style={{ color: '#86868b' }}>
            16問・約1分
          </p>
        </div>

        {/* Category cards */}
        <div>
          <p
            className="text-center text-[11px] font-semibold tracking-[0.1em] uppercase mb-3"
            style={{ color: '#86868b' }}
          >
            4つの不安タイプ
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {CATEGORY_CARDS.map((cat) => (
              <div
                key={cat.key}
                className="rounded-2xl p-4"
                style={{ background: cat.bg }}
              >
                <p
                  className="text-[14px] font-semibold mb-1 tracking-[-0.01em]"
                  style={{ color: cat.color }}
                >
                  {cat.label}
                </p>
                <p
                  className="text-[11px] leading-[1.5]"
                  style={{ color: '#86868b' }}
                >
                  {cat.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Previous result */}
        {mounted && result && prevType ? (
          <div
            className="rounded-2xl px-4 py-3 flex items-center justify-between"
            style={{ border: '1px solid rgba(0,0,0,0.08)' }}
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] mb-0.5" style={{ color: '#86868b' }}>
                前回の診断結果
              </p>
              <p className="text-[14px] font-semibold" style={{ color: '#1d1d1f' }}>
                {prevType.name}
              </p>
              <p className="text-[11px]" style={{ color: '#86868b' }}>{prevDate}</p>
            </div>
            <Link href="/history" className="text-[14px] flex-shrink-0" style={{ color: '#0071e3' }}>
              結果を見る ›
            </Link>
          </div>
        ) : (
          /* Spacer when no previous result */
          <div />
        )}

      </div>
    </div>
  );
}
