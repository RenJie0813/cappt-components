import { CSSProperties } from 'react';
import cs from 'classnames';
import './CLoadingDot.scss';

export function CLoadingDot({
  className = '',
  style = null,
  dotStyle = null,
}: {
  className?;
  style?: CSSProperties;
  dotStyle?: CSSProperties;
}) {
  return (
    <div className={cs('CLoadingDot flex-center', className)} style={style}>
      {new Array(3).fill(1).map((it, i) => (
        <span key={i} style={{ animationDelay: i * 0.3 + 's', ...dotStyle }} />
      ))}
    </div>
  );
}
