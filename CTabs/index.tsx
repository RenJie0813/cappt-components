import './index.scss';
import cs from 'classnames';
import { Tabs, TabsProps } from 'antd';

export function CTabs({
  className = '',
  indicator = 'line',
  compatible,
  ...props
}: {
  indicator?: 'line' | 'block' | 'short';
  compatible?; //是否兼容移动端
} & TabsProps) {
  return (
    <Tabs
      className={cs('CTabs ' + className, 'CTabs-indicator-' + indicator, { 'CTabs-compatible': compatible })}
      {...props}
    />
  );
}
