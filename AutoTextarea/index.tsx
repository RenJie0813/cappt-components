import './index.scss';
import { forwardRef } from 'react';
import { IAutoTextarea } from 'islide-ui';

export const AutoTextarea = forwardRef<
  HTMLTextAreaElement,
  { onChange } & React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(function ({ className = '', ...props }, ref) {
  return <IAutoTextarea className={'AutoTextarea ' + className} ref={ref} {...props} />;
});
