'use client';

import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface ItemPhotoProps {
  src: string;
  alt: string;
  className?: string;
}

export function ItemPhoto({ src, alt, className = 'w-full h-56' }: ItemPhotoProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`${className} rounded-lg bg-stone-100 border border-stone-200 flex flex-col items-center justify-center gap-2 text-stone-500 p-4 text-center`}
      >
        <ImageIcon className="w-7 h-7 text-stone-400" strokeWidth={1.75} />
        <span className="text-sm font-medium text-stone-600">No Photo</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} object-cover rounded-lg border border-stone-200 bg-stone-100`}
    />
  );
}
