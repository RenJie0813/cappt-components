import { HTMLAttributes } from 'react';
import IcLogoRound from '@/assets/img/loading.png';
import './index.scss';

/**带logo黑色背景的alert */
export function CLogoAlert({ className = '', children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={'CLogoAlert flex-row ' + className} {...props}>
      <img src={IcLogoRound.src} width={20} />
      {children}
    </div>
  );
}
