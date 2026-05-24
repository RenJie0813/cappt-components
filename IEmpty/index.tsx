import { Empty, EmptyProps } from 'antd';
import './index.scss';

export function IEmpty({ className, ...props }: EmptyProps) {
  return (
    <Empty
      className={'IEmpty ' + className}
      image={require('./empty.png').default.src}
      description={'暂无内容'}
      {...props}
    />
  );
}
