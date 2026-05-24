import { Spin, SpinProps } from 'antd';
import './index.scss';

export function ISpin({ wrapperClassName = '', ...props }: SpinProps) {
  return <Spin wrapperClassName={'ISpin ' + wrapperClassName} {...props} />;
}
