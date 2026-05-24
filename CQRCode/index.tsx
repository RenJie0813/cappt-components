import { QRCode, QRCodeProps } from 'antd';
import './index.scss';

export function CQRCode({ className = '', ...props }: QRCodeProps) {
  return (
    <QRCode
      className={'CQRCode ' + className}
      bordered={false}
      bgColor='#fff'
      {...props}
      style={{ ...(props?.style || {}) }}
    />
  );
}
