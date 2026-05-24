import './index.scss';
import Icon from '@ant-design/icons';
import IcArrowRight from './arrow_right.svg';
import { intl } from '@/utils/iIntl';

export default function IMore({
  children,
  className = '',
  ...props
}: React.DetailedHTMLProps<React.AnchorHTMLAttributes<HTMLAnchorElement>, HTMLAnchorElement>) {
  return (
    <a className={'IMore ' + className} target={'_blank'} {...props}>
      {children || intl.formatMessage({ id: 'home_More' })}
      <Icon className={'IMore-icon'} component={IcArrowRight} />
    </a>
  );
}
