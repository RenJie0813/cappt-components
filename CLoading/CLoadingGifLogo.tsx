import { HTMLAttributes } from 'react';
import { CLogoAlert } from '../CLogoAlert';
import './CLoadingGifLogo.scss';
import { APP_CONFIG } from '@/app.config';

export function CLoadingGifLogo({
  className = '',
  children,
  showBackground = true,
  ...props
}: HTMLAttributes<HTMLDivElement> & { showBackground?: boolean }) {
  return (
    <div className={'CLoadingGifLogo ' + className} {...props}>
      {showBackground && <img src={APP_CONFIG.getImgUrl('Loading_1.gif')} width={'100%'} height={'100%'} />}
      <CLogoAlert className='CLoadingGifLogo-text'>{children}</CLogoAlert>
    </div>
  );
}
