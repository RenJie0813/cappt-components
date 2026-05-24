import { Radio, RadioProps } from 'antd';
import './index.scss';

export function CRadio({ className = '', ...props }: RadioProps) {
  return <Radio className={'CRadio ' + className} {...props} />;
}
