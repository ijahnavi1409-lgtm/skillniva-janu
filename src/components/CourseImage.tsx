import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface CourseImageProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
}

export function CourseImage({ src, alt, title, className = '' }: CourseImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#042142] via-[#0B465A] to-[#001834] text-[#8BFBF8] p-6 text-center ${className}`}
      >
        <BookOpen className="w-8 h-8 opacity-80" strokeWidth={1.5} aria-hidden="true" />
        <span className="text-sm font-medium text-[#EAF8F9]">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
