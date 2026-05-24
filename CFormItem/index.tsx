import { Form, FormItemProps } from 'antd';
import './index.scss';

export function CFormItem({ className = '', ...props }: FormItemProps) {
  return <Form.Item className={'CFormItem ' + className} {...props} />;
}
