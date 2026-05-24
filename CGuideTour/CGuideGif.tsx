import { HTMLAttributes } from 'react';
import './CGuideGif.scss';

export function CGuideGif({
  className = '',
  scale = null,
  style,
  ...props
}: {
  scale?: number;
} & HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`CGuideGif ${className}`}
      style={{ flexShrink: 0, transform: `scale(${scale})`, ...style }}
      {...props}
    />
  );
}
