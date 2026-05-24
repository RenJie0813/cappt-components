import { forwardRef, Ref } from 'react';
import cs from 'classnames';
import './index.scss';

export const CIcon = forwardRef(function CIcon(
  {
    className = '',
    style,
    dot,
    selected,
    padding,
    disabled,
    ...props
  }: { dot?; selected?; padding?; disabled? } & React.HTMLAttributes<HTMLSpanElement>,
  ref: Ref<HTMLSpanElement>,
) {
  return (
    <span
      ref={ref}
      className={cs('CIcon ' + className, {
        'IIcon-dot': dot,
        'IIcon-selected': selected,
        'IIcon-disabled': disabled,
      })}
      style={{ padding, ...style }}
      {...props}
    />
  );
});
