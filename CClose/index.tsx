import IcClose from '@/assets/workspace/Close-1.svg';
import { SVGTitleProps } from '@/index';
import './index.scss';

export function CClose({ className = '', ...props }: SVGTitleProps) {
  return <IcClose className={'CClose ' + className} {...props} />;
}
