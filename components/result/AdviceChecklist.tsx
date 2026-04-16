'use client';

import { getAdviceByTypeId } from '@/constants/adviceContent';

interface AdviceChecklistProps {
  typeId: string;
}

export default function AdviceChecklist({ typeId }: AdviceChecklistProps) {
  const items = getAdviceByTypeId(typeId);

  if (items.length === 0) return null;

  return (
    <div className="flex flex-col gap-3">
      {items.map((item) => (
        <div key={item.id} className="flex items-start gap-3">
          <span className="mt-1 flex-shrink-0" style={{ color: '#0071e3' }}>•</span>
          <span
            className="text-[15px] leading-[1.47] tracking-[-0.016em]"
            style={{ color: '#1d1d1f' }}
          >
            {item.text}
          </span>
        </div>
      ))}
    </div>
  );
}
