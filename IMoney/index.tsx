import React, { CSSProperties, useMemo } from 'react';
import './index.scss';

type IMoneyProps = {
  value: number;
  currency?: string;
  className?: string;
  style?: CSSProperties;
};

export function IMoney({ value = 0, currency = '¥', style, className = '' }: IMoneyProps) {
  const moneys = useMemo(() => (Math.floor(value) / 100).toString().split('.'), [value]);

  return (
    <span className={'IMoney ' + className} style={style}>
      <span className={'money-currency'}>{currency}</span>
      <span className={'money-integer'}>{moneys[0]}</span>
      {moneys[1] && <span className={'money-decimal'}>.{moneys[1]}</span>}
    </span>
  );
}
