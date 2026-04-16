'use client';

interface ProgressBarProps {
  current: number;
  total: number;
}

export default function ProgressBar({ current, total }: ProgressBarProps) {
  const percentage = (current / total) * 100;

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-2">
        <span className="text-[13px] tracking-[-0.008em]" style={{ color: '#86868b' }}>
          進捗
        </span>
        <span
          className="text-[13px] font-semibold tabular-nums tracking-[-0.008em]"
          style={{ color: '#1d1d1f' }}
        >
          問{current} / 全{total}問
        </span>
      </div>

      {/* Apple-style thin progress bar */}
      <div
        className="w-full rounded-full overflow-hidden"
        style={{ height: '2px', background: 'rgba(0,0,0,0.1)' }}
        role="progressbar"
        aria-valuenow={current}
        aria-valuemin={1}
        aria-valuemax={total}
        aria-label={`問${current} / 全${total}問`}
      >
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%`, background: '#0071e3' }}
        />
      </div>
    </div>
  );
}
