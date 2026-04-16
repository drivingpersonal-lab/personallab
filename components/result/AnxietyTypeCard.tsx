'use client';

import { AnxietyTypeDefinition } from '@/constants/anxietyTypes';

interface AnxietyTypeCardProps {
  type: AnxietyTypeDefinition;
}

export default function AnxietyTypeCard({ type }: AnxietyTypeCardProps) {
  return (
    /*
     * Apple card pattern: #f5f5f7 on white page.
     * Colored top bar replaces colored border — cleaner, more Apple-like.
     */
    <div className="apple-card">
      {/* Colored accent top bar */}
      <div style={{ height: '4px', background: type.color }} />

      <div className="p-6">
        {/* Badge */}
        <span
          className="inline-block text-[11px] font-semibold text-white px-3 py-1 rounded-pill mb-4 uppercase tracking-[0.06em]"
          style={{ background: type.color, borderRadius: '980px' }}
        >
          あなたのタイプ
        </span>

        {/* Type name */}
        <h2
          className="text-[28px] font-semibold leading-[1.14] tracking-[0.007em] mb-3"
          style={{ color: type.color }}
        >
          {type.name}
        </h2>

        {/* Comment */}
        <p
          className="text-[17px] font-normal leading-[1.47] tracking-[-0.022em] mb-3"
          style={{ color: '#1d1d1f' }}
        >
          {type.comment}
        </p>

        {/* Description */}
        <p
          className="text-[15px] leading-[1.47] tracking-[-0.016em]"
          style={{ color: '#6e6e73' }}
        >
          {type.description}
        </p>
      </div>
    </div>
  );
}
