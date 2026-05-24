import { useMemo } from 'react';
import cs from 'classnames';
import './index.scss';

export function CCheck({
  className = '',
  items,
  multiple = false,
  showAll,
  value,
  onChange,
  ...props
}: {
  className?;
  items;
  multiple?: boolean;
  showAll?: true | React.ReactNode;
  value?;
  onChange?;
} & React.HTMLAttributes<HTMLDivElement>) {
  if (showAll == true) showAll = '全部';
  const value_ = useMemo(() => {
    if (multiple && typeof value == 'string') return [value];
    return value;
  }, [value]);

  const handleClick = (key) => {
    if (!key || !multiple) onChange(key ? [key] : null);
    else {
      let arr = [];
      if (!value_) arr.push(key);
      else if (value_.includes(key)) arr = value_.filter((it) => it !== key);
      else arr = [...value_, key];
      if (!arr.length) arr = undefined;
      onChange(arr);
    }
  };

  return (
    <div className={'CCheck flex-row ' + className} {...props}>
      {showAll && (
        <div className={cs('CCheck-item flex-center', { check: !value_ })} onClick={() => handleClick(undefined)}>
          {showAll}
        </div>
      )}
      {items?.map((it, i) => (
        <div
          key={i}
          className={cs('CCheck-item flex-center', { check: value_?.includes?.(it.key) })}
          onClick={() => handleClick(it?.key)}
        >
          {it.label}
        </div>
      ))}
    </div>
  );
}
