import { Checkbox, CheckboxProps } from 'antd';
import './index.scss';

export function CCheckbox({ className = '', ...props }: CheckboxProps) {
  return <Checkbox className={'CCheckbox ' + className} {...props} />;
}
