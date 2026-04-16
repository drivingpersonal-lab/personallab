'use client';

interface CategoryDetail {
  key: string;
  label: string;
  color: string;
  score: number;
  comment: string;
  description: string;
}

interface DetailSectionProps {
  scores: {
    knowledge: number;
    skill: number;
    experience: number;
    environment: number;
  };
}

const CATEGORY_DETAILS: Omit<CategoryDetail, 'score'>[] = [
  {
    key: 'knowledge',
    label: '知識不安',
    color: '#1d1d1f',
    comment: '「どうすればいいか分からない」という感覚、とても自然です。',
    description:
      'ルールや標識の意味があいまいなまま運転するのは誰でも不安です。知識を整理するだけで気持ちがラクになることがあります。',
  },
  {
    key: 'skill',
    label: '技術不安',
    color: '#1d1d1f',
    comment: '「体がうまく動かせるか」という心配、よく聞くお悩みです。',
    description:
      '頭では分かっていても体が追いつかない感覚は、経験を重ねることで少しずつ変わっていきます。',
  },
  {
    key: 'experience',
    label: '経験不安',
    color: '#1d1d1f',
    comment: '過去の体験が今も残っているのですね。それだけ真剣に向き合ってきた証です。',
    description:
      '怖い記憶は消えなくても、新しい安心できる経験が少しずつ上書きされていきます。',
  },
  {
    key: 'environment',
    label: '環境不安',
    color: '#1d1d1f',
    comment: '「一人でいざとなったら」という不安、すごく共感できます。',
    description:
      '誰かがいる安心感はとても大切です。その感覚を大切にしながら、少しずつ慣れていける方法を一緒に考えましょう。',
  },
];

export default function DetailSection({ scores }: DetailSectionProps) {
  const categories: CategoryDetail[] = CATEGORY_DETAILS.map((cat) => ({
    ...cat,
    score: scores[cat.key as keyof typeof scores],
  }));

  return (
    <div className="flex flex-col gap-3">
      {categories.map((cat) => {
        const isHigh = cat.score >= 50;
        return (
          /* Apple card pattern: #f5f5f7 cards on white page */
          <div key={cat.key} className="apple-card p-5">
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <span
                  className="font-semibold text-[17px] tracking-[-0.022em]"
                  style={{ color: '#1d1d1f' }}
                >
                  {cat.label}
                </span>
              </div>
              <span
                className="text-[19px] font-semibold tabular-nums tracking-[-0.003em]"
                style={{ color: cat.color }}
              >
                不安度 {cat.score}
              </span>
            </div>

            {/* Score bar — Apple's thin 2px style */}
            <div
              className="w-full rounded-full mb-4 overflow-hidden"
              style={{ height: '2px', background: 'rgba(0,0,0,0.1)' }}
            >
              <div
                className="h-full rounded-full transition-all duration-500 ease-out"
                style={{ width: `${cat.score}%`, background: cat.color }}
              />
            </div>

            {/* Content */}
            {isHigh ? (
              <div>
                <p
                  className="text-[15px] font-semibold tracking-[-0.016em] mb-1.5"
                  style={{ color: '#1d1d1f' }}
                >
                  {cat.comment}
                </p>
                <p
                  className="text-[15px] leading-[1.47] tracking-[-0.016em]"
                  style={{ color: '#6e6e73' }}
                >
                  {cat.description}
                </p>
              </div>
            ) : (
              <p
                className="text-[15px] tracking-[-0.016em] italic"
                style={{ color: '#86868b' }}
              >
                今のところ、この分野はあまり気になっていないようです
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
