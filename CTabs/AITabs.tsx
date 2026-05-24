import { Tabs, TabsProps } from 'antd';
import cs from 'classnames';
import './AITabs.scss';

export function AITabs({ className = '', ...props }: {} & TabsProps) {
  return <Tabs className={cs('AITabs ' + className)} {...props} />;
}
