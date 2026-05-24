import React from 'react';
import './index.scss';

export function IProgress({
  percent,
  fgStyle,
  ...props
}: React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement> & {
  percent;
  fgStyle?;
}) {
  return (
    <div className={'IProgress'} {...props}>
      <div className={'IProgress-fg'} style={{ width: percent + '%', ...fgStyle }} />
    </div>
  );
}
