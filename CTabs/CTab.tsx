import { CSSProperties, ReactNode, useEffect, useRef, useState } from 'react';
import cs from 'classnames';
import './CTab.scss';

export function CTab({
  tabs,
  value,
  onChange,
  className = '',
  type = 'horizontal',
  ...props
}: {
  tabs: { value; label: ReactNode }[];
  value;
  onChange;
  type?: 'horizontal' | 'vertical';
} & React.HTMLAttributes<HTMLDivElement>) {
  const elRef = useRef<HTMLDivElement>(null);
  const [indicatorStyle, setIndicatorStyle] = useState<CSSProperties>();

  useEffect(() => {
    const elSelected = elRef.current?.querySelector<HTMLDivElement>('.CTab-selected');
    if (elSelected)
      setIndicatorStyle({
        top: elSelected.offsetTop,
        left: elSelected.offsetLeft,
        width: elSelected.offsetWidth,
        height: elSelected.offsetHeight,
      });
  }, [tabs, value]);

  return (
    <div className={cs('CTab ' + className, 'CTab-' + type)} ref={elRef} {...props}>
      <span className={'CTab-indicator'} style={indicatorStyle} />
      {tabs?.map((it) => (
        <div
          key={it.value}
          className={cs('CTab-item', { 'CTab-selected': it.value == value })}
          onClick={(e) => onChange?.(it.value)}
        >
          {it.label}
        </div>
      ))}
    </div>
  );
}
