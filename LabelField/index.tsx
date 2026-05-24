import './index.scss';
import cs from 'classnames';

export function LabelField({
  label,
  children,
  className = '',
  ...props
}: { label } & React.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label className={cs('LabelField flex-row', className)} {...props}>
      <span className={'LabelField-label'}>{label}</span>
      {children}
    </label>
  );
}
