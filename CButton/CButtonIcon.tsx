import './CButtonIcon.scss';

export function CButtonIcon({ className = '', elRef, ...props }: { elRef? } & React.HTMLAttributes<HTMLSpanElement>) {
  return <span className={'CButtonIcon ' + className} ref={elRef} {...props} />;
}
